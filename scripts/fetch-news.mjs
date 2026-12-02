// Builds the edition files the page reads (site/data/<country>.json).
// Runs on a schedule in GitHub Actions. Keys come from the GNEWS_KEYS secret
// (comma separated) and never reach the page.
//
// To stay inside the free quota, busy countries refresh often and the rest rarely.
// A country that is still fresh is copied over from the live site instead of refetched.
import fs from 'node:fs/promises';

const MINUTES = {
  us: 60, gb: 60, in: 60, pk: 60,
  ca: 360, au: 360, fr: 360, de: 360, jp: 360, br: 360, za: 360, ng: 360, mx: 360, ru: 360, cn: 360,
  world: 180
};

// Language to ask for. Countries that publish little in English get their own language.
const LANG = { fr: 'fr', de: 'de', jp: 'ja', br: 'pt', mx: 'es', ru: 'ru', cn: 'zh' };

const keys = (process.env.GNEWS_KEYS || '').split(',').map(s => s.trim()).filter(Boolean);
const site = (process.env.SITE_URL || '').replace(/\/$/, '');
const slack = 5 * 60 * 1000; // scheduled runs drift a little
const now = Date.now();
let keyIndex = new Date().getUTCHours() % Math.max(keys.length, 1); // spread load across keys
const spent = new Set();

if (!keys.length) {
  console.error('GNEWS_KEYS is empty. Add it under Settings > Secrets and variables > Actions.');
  process.exit(1);
}

async function previous(cc) {
  if (!site) return null;
  try {
    const r = await fetch(`${site}/data/${cc}.json`, { cache: 'no-store' });
    return r.ok ? await r.json() : null;
  } catch { return null; }
}

async function fromGNews(cc) {
  const q = new URLSearchParams({ lang: LANG[cc] || 'en', max: '10' });
  if (cc !== 'world') q.set('country', cc);
  for (let tries = 0; tries < keys.length; tries++) {
    const i = (keyIndex + tries) % keys.length;
    if (spent.has(i)) continue;
    q.set('token', keys[i]);
    const r = await fetch((process.env.GNEWS_URL || 'https://gnews.io/api/v4/top-headlines') + '?' + q);
    if ([401, 403, 429].includes(r.status)) { spent.add(i); continue; } // key rejected or out for today, try the next one
    if (!r.ok) throw new Error(`GNews answered ${r.status} for ${cc}`);
    keyIndex = i;
    const j = await r.json();
    return (j.articles || []).filter(a => a && a.url && a.title);
  }
  throw new Error('no key was accepted (rejected or out of requests)');
}

await fs.mkdir('site/data', { recursive: true });
const report = {};
let fetched = 0;

for (const [cc, mins] of Object.entries(MINUTES)) {
  const old = await previous(cc);
  const age = old && old.updatedAt ? now - Date.parse(old.updatedAt) : Infinity;
  let out = old;
  if (age > mins * 60 * 1000 - slack) {
    try {
      const articles = await fromGNews(cc);
      if (articles.length) { out = { country: cc, updatedAt: new Date().toISOString(), articles }; fetched++; report[cc] = 'fetched'; }
      else report[cc] = old ? 'empty, kept old' : 'empty';
    } catch (e) {
      report[cc] = (old ? 'failed, kept old: ' : 'failed: ') + e.message;
    }
    await new Promise(r => setTimeout(r, 1100)); // free plan allows about one request a second
  } else {
    report[cc] = 'still fresh';
  }
  if (out) await fs.writeFile(`site/data/${cc}.json`, JSON.stringify(out));
}

await fs.writeFile('site/data/meta.json', JSON.stringify({ generatedAt: new Date().toISOString(), report }, null, 1));
console.log(JSON.stringify({ fetched, keysUsedUp: spent.size, report }, null, 1));
