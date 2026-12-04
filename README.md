<p align="center">
  <img src="docs/banner.png" alt="E Daily, the Baker Street Edition" width="100%">
</p>

<p align="center">
  <b>A live news reader that looks like a Victorian newspaper.</b><br>
  Real headlines and real photos, printed in sepia on parchment.
</p>

<p align="center">
  <a href="https://github.com/Abdul-Rehman127/E-paper/raw/main/download/E-Daily.exe">
    <img src="https://img.shields.io/badge/%E2%AC%87%20Download%20for%20Windows-E--Daily.exe-7B1E16?style=for-the-badge&logo=windows&logoColor=white" alt="Download E-Daily.exe for Windows" height="48">
  </a>
</p>

<p align="center">
  <a href="#what-it-does">What it does</a> &nbsp;·&nbsp;
  <a href="#a-closer-look">Screenshots</a> &nbsp;·&nbsp;
  <a href="#run-it-in-a-browser">Run in a browser</a> &nbsp;·&nbsp;
  <a href="#under-the-hood">Under the hood</a>
</p>

<br>

I wanted a news page that felt like holding a paper, not scrolling a feed. E Daily
pulls current top stories and lays them out the way a broadsheet would: one big lead
story, a couple of smaller ones beside it, three across the bottom. When news breaks,
the new story takes the lead spot and the older ones move down.

Every photo is turned sepia, so it all sits on the page like it was printed there.
There is a day edition and a dark one, called the Gaslight Edition.

> [!NOTE]
> **Windows may warn you the first time you open the exe.** The app isn't code-signed
> yet, so SmartScreen doesn't recognise it. Click **More info**, then **Run anyway**.

<br>

## Download

**Windows (64-bit):** grab [`E-Daily.exe`](https://github.com/Abdul-Rehman127/E-paper/raw/main/download/E-Daily.exe)
and double-click it. It opens in its own window. There is nothing to install and no
terminal or localhost to deal with.

Not on Windows? Skip to [run it in a browser](#run-it-in-a-browser). It is one HTML file.

<br>

## What it does

<table>
  <tr>
    <td width="50%" valign="top">
      <b>A front page that rearranges itself</b><br>
      Stories sit in six-story pages with uneven columns. Press <b>Check for news</b>, or
      wait, and anything new is set at the top with a red <i>Stop Press</i> stamp.
    </td>
    <td width="50%" valign="top">
      <b>Photos printed in sepia</b><br>
      Real article photos get a brown-and-white treatment with a halftone texture. If a
      photo is missing or broken, an engraved drawing fills the space.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <b>Pick your country</b><br>
      Switch the edition to the US, UK, Pakistan, India, Japan and a dozen more, or read
      worldwide. Search filters whatever is already on the page.
    </td>
    <td valign="top">
      <b>Telegraph Alerts</b><br>
      Turn them on and you get a desktop notification when a new top story appears while
      the app is open.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <b>Listen to the news</b><br>
      Read any story aloud, skip to the next, or switch to Urdu. It moves down the page
      on its own as it goes.
    </td>
    <td valign="top">
      <b>Letters to the Editor</b><br>
      Vote on stories and leave a comment under any of them. Both are saved on your
      device and stay put when you reload.
    </td>
  </tr>
  <tr>
    <td valign="top">
      <b>The Map Room</b><br>
      A map showing where the stories on your page come from, by publisher country.
    </td>
    <td valign="top">
      <b>Print an Edition</b><br>
      Print the day as a one-page broadsheet (Fraktur masthead, ruled columns, sepia photos) or save it as a PDF, or save a single story as an image.
    </td>
  </tr>
</table>

<br>

## A closer look

<table>
  <tr>
    <td align="center"><b>Daylight Edition</b></td>
    <td align="center"><b>Gaslight Edition</b></td>
  </tr>
  <tr>
    <td><img src="docs/screenshots/light-mode.jpg" alt="The front page in the day edition"></td>
    <td><img src="docs/screenshots/dark-mode.jpg" alt="The front page in the Gaslight Edition"></td>
  </tr>
</table>

<table>
  <tr>
    <td align="center" width="34%"><b>On a phone</b></td>
    <td align="center" width="66%"><b>The reading view</b></td>
  </tr>
  <tr>
    <td valign="top"><img src="docs/screenshots/phone.jpg" alt="The front page on a phone, one column"></td>
    <td valign="top"><img src="docs/screenshots/reading.jpg" alt="A story open in the reading view, Gaslight Edition"></td>
  </tr>
</table>

<details>
  <summary><b>The Exchange</b></summary>
  <br>
  <img src="docs/screenshots/exchange.jpg" alt="The Exchange panel with stock and index charts">
  <br>
  Stocks, indexes, gold, oil and crypto come from real quotes that the same hourly Action
  publishes (about 15 minutes delayed, and the tag next to the heading shows when they were
  last updated). If the quotes file is ever missing, the panel falls back to generated sample
  numbers and the tag says "Sample data, not live".
</details>

> The screenshots use placeholder stories and generated photos, so you can see the
> layout without a news API key.

<br>

## Run it in a browser

Open `E-paper.html` and it loads the latest published edition. The page itself is one
file. It reads its news from the `data/` folder of the published site (see below), so
it needs an internet connection but no API key.

<br>

## Under the hood

<details>
<summary><b>How it's built</b></summary>

<br>

`E-paper.html` is the whole app: markup, styles and script in one file, with no build
step and no framework. Libraries load from CDNs:

| Used for | Library |
|---|---|
| Charts in The Exchange | Chart.js |
| The Map Room | Leaflet and Leaflet.heat |
| Saving a story as an image | html2canvas |
| Print Edition | CSS print layout |

Fonts are UnifrakturCook for the masthead, Playfair Display for headlines, EB Garamond
for body text and IM Fell English SC for labels.

Votes, comments, your theme and your alert setting live in `localStorage`. Nothing
leaves your device except the requests for the news files, the photo hosts, and a free
translation service when you use the Urdu reader.

</details>

<details>
<summary><b>Where the news comes from</b></summary>

<br>

The page never talks to the news API. A GitHub Action
(`.github/workflows/news.yml`) runs every hour, asks [GNews](https://gnews.io) for the
top headlines, and publishes the results as small JSON files at `data/<country>.json`
on GitHub Pages. Everyone who opens the app, in a browser or in the exe, reads those
same files. So the number of API calls depends on the schedule, not on how many people
are reading, and the keys never reach the page.

Market quotes work the same way: `scripts/fetch-markets.mjs` runs in the same job (no key
needed) and writes `data/markets.json`. If a symbol fails to load, its last published
numbers stay up.

Busy editions (US, UK, India, Pakistan) refresh every hour. The rest refresh every few
hours, and a country that is still fresh is not fetched again. If a key runs out, the
script moves to the next one, and if everything fails it keeps the previous edition up.

**To run your own copy**
1. Fork the repo and turn on Pages under Settings, Pages, with the source set to GitHub Actions.
2. Get one or more free keys at gnews.io and add them as a repository secret named
   `GNEWS_KEYS`, separated by commas.
3. Run the **Refresh news** workflow once from the Actions tab.
4. If you use a custom domain, add a repository variable `SITE_URL` with its address.
   Also change `PUBLISHED_DATA` near the top of the script in `E-paper.html` so the
   desktop app reads from your site.

</details>

<details>
<summary><b>Build the Windows app yourself</b></summary>

<br>

The exe is an Electron wrapper around `E-paper.html`, packaged as a portable build.

```sh
cd desktop
npm install
npm run build:win
```

The result is `desktop/dist/E-Daily.exe`. Copy it into `download/` to update the file
that the download button points to. The icon lives in `desktop/build/`.

</details>

<details>
<summary><b>Known limits</b></summary>

<br>

- The free GNews plan returns about ten stories per request, so each edition is one
  ten-story page. There is no endless scroll.
- Editions are as fresh as the last scheduled run, up to an hour old for the busy
  countries and a few hours for the rest.
- GNews only sends a short preview of each article, so the reading view is a preview
  with a link to the full story on the publisher's site.
- Market quotes are delayed about 15 minutes and refresh hourly, so this is not a trading screen. They come from Yahoo Finance's public chart endpoint, which is unofficial and could change.
- The exe is unsigned, so Windows shows the SmartScreen warning.

</details>

<br>

<p align="center">
  Made by <a href="https://github.com/Abdul-Rehman127">Abdul</a>
</p>
