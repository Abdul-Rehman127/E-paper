# E Daily

A single self-contained HTML page that aggregates live news into a
newspaper-style reading experience, entirely client-side.

## Download

<p align="center">
  <a href="https://github.com/Abdul-Rehman127/E-paper/raw/main/download/E-Daily.exe">
    <img src="https://img.shields.io/badge/%E2%AC%87%20Download%20for%20Windows-E--Daily.exe-2ea44f?style=for-the-badge&logo=windows&logoColor=white" alt="Download E-Daily.exe for Windows" height="48">
  </a>
</p>

Grab the standalone **E-Daily.exe** (Windows 64-bit) from the
[download folder](https://github.com/Abdul-Rehman127/E-paper/tree/main/download),
double-click it, and the e-paper opens in its own app window. No terminal, no
localhost. Windows may show a SmartScreen warning since the app is not
code-signed: click "More info", then "Run anyway".

## Screenshots

| Daylight | Gaslight |
|---|---|
| ![Daylight edition](docs/screenshots/light-mode.png) | ![Gaslight edition](docs/screenshots/dark-mode.png) |

## Features

- Live article feed with search and a country filter
- Per-article share / save / text-to-speech ("Listen") / read-more actions, and comments
- A menu with: a world map view (Leaflet + heatmap), theme toggle (light/dark),
  PDF export of the current page (html2canvas + jsPDF), breaking-news alerts,
  and a financial markets panel with stock charts (Chart.js)

## Running it

No build step, no dependencies to install. Open `E-paper.html` directly in a
browser, or serve it:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000/E-paper.html
```

All libraries (Leaflet, Leaflet.heat, Chart.js, html2canvas, jsPDF, Font
Awesome) load from CDNs with pinned versions.

## Building the desktop app

The Windows exe is an Electron wrapper around `E-paper.html`. To rebuild it:

```sh
cd desktop
npm install
npm run build:win   # output: desktop/dist/E-Daily.exe (copy to download/ to publish)
```
