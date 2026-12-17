// Page URLs that work both locally and on GitHub Pages.
// BASE_URL comes from `base` in vite.config.ts ("/portfolio/").
const base = import.meta.env.BASE_URL

export const homeUrl = base
export const beyondUrl = `${base}beyond.html`
// Prototype game, served as-is from public/ (not built by Vite).
export const underControlUrl = `${base}under-control.html`
