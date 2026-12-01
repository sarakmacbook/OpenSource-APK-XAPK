# OpenSource APK/XAPK

A web UI storefront for **free & open-source Android apps** — browse, search, download and inspect **APK / XAPK** builds. 100% FOSS, no ads, no tracking.

## Features

- **Browse** 24 real open-source apps (Firefox, Signal, VLC, NewPipe, Termux, Bitwarden, Syncthing, F-Droid, …) with ratings, downloads, size, version and license
- **Search + filters** — live search, category pills, license filter (GPL / Apache / MPL / AGPL), sorting
- **App details** — screenshots, features, permissions, changelog, install help, APK + XAPK download buttons (links to official F-Droid / GitHub sources)
- **APK / XAPK Analyzer** — drag & drop any `.apk` / `.xapk` file to inspect package, version, SDK, signature, permissions and a safety score — entirely in the browser, nothing is uploaded
- **Library** — favorites, download history and uploaded files, persisted in `localStorage`
- **Charts** — Top downloads, Top rated, Recently updated
- **Dark / light theme**, fully responsive, Material-You-inspired design

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build for production

```bash
npm run build    # outputs to dist/
npm run preview  # preview the production build
```

Deploy `dist/` to any static host (Vercel, Netlify, GitHub Pages).

## Project structure

```
index.html
src/
  main.jsx
  App.jsx                  — layout, state, routing (views)
  data/apps.js             — app catalog + categories
  components/
    Header.jsx             — logo, search, nav, theme toggle
    Hero.jsx               — headline, stats, featured spotlight
    AppCard.jsx            — app card + star rating
    AppDetail.jsx          — detail modal with downloads
    Analyzer.jsx           — drag-and-drop APK/XAPK inspector
    Charts.jsx             — top downloads / rated / updated
    Library.jsx            — favorites, downloads, uploads
  styles.css               — design system (CSS variables, dark/light)
```

## Tech

React 18 + Vite 6 + Lucide icons. No backend required — all state is client-side.
