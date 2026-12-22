# akbope: portfolio

Portfolio of Akbope Bakytkeldy, product designer and full-stack developer.
Live at **https://aqinaq.github.io/akbopebakytkeldy/**

The home page is one full-screen 3D scene. Click the head and it turns to glass, showing a brain inside. Each of the brain's five parts opens a hologram panel with one section: about, product & web, experience, graphic design and motion. `/list` is a simple scrolling version of the same content, `/work/:slug` holds the case studies and `/notes` is a short news feed. Everything is in English and Kazakh.

## Stack

Vite · React 19 · TypeScript · react-router · three.js. Static site: no backend.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build
```

## Where things live

| What | Where |
| --- | --- |
| All text (EN + ҚАЗ) | `src/content/*`: edit here, components only read it |
| Interface strings | `src/i18n/ui.ts` |
| 3D scene (head, brain, transitions) | `src/scene/brainScene.ts` |
| 3D home page and hologram panels | `src/pages/Mind.tsx`, `src/pages/Hologram.tsx` |
| Images, videos, CV, head model | `public/` |
| CV source | `cv/cv-en.html`, printed to `public/akbope-cv.pdf` with `node cv/print.mjs` |

Files in `public/` are referenced with the `B` prefix from `src/content/base.ts`, so the site works under the `/akbopebakytkeldy/` sub-path.

The head model (`public/models/me.glb`) is Draco-compressed. The decoder is in `public/draco/`.

## Deploy

Every push to `main` builds and publishes to GitHub Pages (`.github/workflows/deploy.yml`). The build copies `index.html` to `404.html` so that direct links like `/work/kxtrude` open.
