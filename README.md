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
      Export the current stories as a PDF digest, or save a single story as an image.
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
  <summary><b>The Exchange (sample data)</b></summary>
  <br>
  <img src="docs/screenshots/exchange.jpg" alt="The Exchange panel with stock and index charts">
  <br>
  The stock and index numbers are made up for now and the panel says so. There is no
  free live market feed wired in yet.
</details>

> The screenshots use placeholder stories and generated photos, so you can see the
> layout without a news API key.

<br>

## Run it in a browser

It is a single file. Open `E-paper.html` and it works. If you would rather serve it:

```sh
python3 -m http.server 8000
# open http://localhost:8000/E-paper.html
```

<br>

## Under the hood

<details>
<summary><b>How it's built</b></summary>

<br>

`E-paper.html` is the whole app: markup, styles and script in one file, with no build
step and no framework. News comes from the [GNews](https://gnews.io) top-headlines
endpoint. Libraries load from CDNs:

| Used for | Library |
|---|---|
| Charts in The Exchange | Chart.js |
| The Map Room | Leaflet and Leaflet.heat |
| Saving a story as an image | html2canvas |
| PDF digest | jsPDF |

Fonts are UnifrakturCook for the masthead, Playfair Display for headlines, EB Garamond
for body text and IM Fell English SC for labels.

Votes, comments, your theme and your alert setting live in `localStorage`. Nothing
leaves your device except the requests to GNews, to the photo hosts, and to a free
translation service when you use the Urdu reader.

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

- The free GNews tier caps how many requests you can make and returns about ten stories
  per page. When the limit is hit, the page says so instead of showing an empty feed.
- GNews only sends a short preview of each article, so the reading view is a preview
  with a link to the full story on the publisher's site.
- The API keys are in the page source. That is fine for a personal project but not for
  anything public-facing. The proper fix is a small server that holds the key.
- The Exchange uses sample data, as noted above.
- The exe is unsigned, so Windows shows the SmartScreen warning.

</details>

<br>

<p align="center">
  Made by <a href="https://github.com/Abdul-Rehman127">Abdul</a>
</p>
