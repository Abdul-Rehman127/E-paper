// Builds site/data/markets.json: quotes and chart series for the Exchange panel.
// Source: Yahoo Finance's public chart endpoint (no key). Stock quotes are delayed about
// 15 minutes, and the Action runs hourly, so the page says "delayed", not "live".
// If a symbol fails, its last published numbers are kept so the panel never goes blank.
import { mkdir, writeFile } from 'node:fs/promises';

const site = (process.env.SITE_URL || '').replace(/\/$/, '');
const SYMBOLS = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'META', 'TSLA',
  '^GSPC', '^DJI', '^IXIC', '^FTSE', '^N225', '^HSI',
  'GC=F', 'SI=F', 'CL=F', 'BTC-USD', 'ETH-USD'];
const UA = { 'User-Agent': 'Mozilla/5.0 (compatible; E-Daily/1.0)' };

async function chart(symbol, range, interval) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}?range=${range}&interval=${interval}`;
  const res = await fetch(url, { headers: UA });
  if (!res.ok) throw new Error(`${symbol} ${range}: HTTP ${res.status}`);
  const r = (await res.json())?.chart?.result?.[0];
  if (!r) throw new Error(`${symbol} ${range}: empty`);
  const t = r.timestamp || [], c = r.indicators?.quote?.[0]?.close || [];
  const pts = [];
  for (let i = 0; i < t.length; i++) if (typeof c[i] === 'number' && isFinite(c[i])) pts.push([t[i] * 1000, +c[i].toFixed(2)]);
  return { pts, meta: r.meta || {} };
}

async function quote(symbol) {
  const [d1, d5, y1] = await Promise.all([chart(symbol, '1d', '15m'), chart(symbol, '5d', '60m'), chart(symbol, '1y', '1d')]);
  if (!y1.pts.length) throw new Error(`${symbol}: no daily data`);
  const price = d1.meta.regularMarketPrice ?? y1.pts.at(-1)[1];
  const prev = d1.meta.chartPreviousClose ?? d1.meta.previousClose ?? (y1.pts.at(-2) || y1.pts.at(-1))[1];
  return {
    price: +price.toFixed(2), prevClose: +prev.toFixed(2),
    series: { '1d': d1.pts, '5d': d5.pts, '1m': y1.pts.slice(-22), '6m': y1.pts.slice(-126), '1y': y1.pts }
  };
}

async function previous() {
  if (!site) return {};
  try { const r = await fetch(`${site}/data/markets.json`, { cache: 'no-store' }); if (r.ok) return (await r.json()).quotes || {}; } catch {}
  return {};
}

const old = await previous();
const quotes = {}; let fresh = 0;
for (const s of SYMBOLS) {
  try { quotes[s] = { ...(await quote(s)), asOf: new Date().toISOString() }; fresh++; }
  catch (e) { console.warn('markets:', e.message); if (old[s]) quotes[s] = old[s]; }
}
await mkdir('site/data', { recursive: true });
if (!fresh && !Object.keys(quotes).length) { console.warn('markets: nothing fetched, no file written'); process.exit(0); }
await writeFile('site/data/markets.json', JSON.stringify({ updatedAt: new Date().toISOString(), fresh, quotes }));
console.log(`markets: ${fresh}/${SYMBOLS.length} fresh`);
