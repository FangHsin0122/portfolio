# Cindy Li — Portfolio

My personal portfolio site: who I am, the engineering projects I've built, and life beyond engineering.

**Live site:** https://fanghsin0122.github.io/portfolio/

**Status:** work in progress. The page structure is in place, and the content is coming next.

## Tech stack

- **React 19** for the UI, written as reusable components
- **TypeScript** for type-checked code
- **Tailwind CSS 4** for styling
- **Vite 8** for the dev server and production build
- **GitHub Pages** for hosting, deployed by **GitHub Actions** on every push to `main` (`.github/workflows/deploy.yml`)

## Pages

| Page | File | What's on it |
|---|---|---|
| Home | `index.html` | Hero, about, featured projects, timeline, more projects, contact |
| Beyond | `beyond.html` | Life outside engineering |
| Under Control (prototype) | `public/under-control.html` | A small game prototype (v0.1). Plain HTML, copied as-is by Vite |

Each page is its own HTML file with its own small React app, so there's no client-side router.

## Run locally

Requires [Node.js](https://nodejs.org/) 20.19+ or 22.12+ (Vite 8's minimum).

```bash
npm install       # install dependencies
npm run dev       # dev server at http://localhost:5173/portfolio/
npm run build     # type-check and build the production site into dist/
npm run preview   # serve dist/ locally to check the production build
npm run lint      # check the code with oxlint
```

The site is served from `/portfolio/` (set by `base` in `vite.config.ts`), so local URLs include `/portfolio/` too.

## Project structure

```
.
├── index.html             Home page
├── beyond.html            Beyond page
├── vite.config.ts         base path, Tailwind, and the two page entries
├── public/                files copied as-is (favicon, the game prototype)
└── src/
    ├── main.tsx           starts the Home page
    ├── beyond.tsx         starts the Beyond page
    ├── links.ts           page URLs that work locally and on GitHub Pages
    ├── index.css          Tailwind import
    ├── pages/             one component per page
    └── components/        page sections and the shared Section layout
```
