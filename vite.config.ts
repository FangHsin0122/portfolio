import { resolve } from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // The site is served from https://fanghsin0122.github.io/portfolio/
  base: '/portfolio/',
  plugins: [react(), tailwindcss()],
  build: {
    // Two pages, each with its own HTML file (no router).
    rolldownOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        beyond: resolve(import.meta.dirname, 'beyond.html'),
      },
    },
  },
})
