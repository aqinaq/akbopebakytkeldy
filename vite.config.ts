import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { defineConfig, type Plugin } from 'vite'

/** The site is served from https://aqinaq.github.io/akbopebakytkeldy/ (GitHub Pages). Dev stays at '/'. */
const BASE = '/akbopebakytkeldy/'

/**
 * GitHub Pages has no SPA rewrites. Every known route gets its own copy of index.html (so /list, /notes and
 * /work/<slug> open directly with a 200), and 404.html catches anything else.
 */
const spaFallback = (): Plugin => ({
  name: 'spa-routes',
  apply: 'build',
  closeBundle() {
    const out = resolve(__dirname, 'dist')
    const index = resolve(out, 'index.html')
    const slugs = [...readFileSync(resolve(__dirname, 'src/content/projects.data.ts'), 'utf8').matchAll(/"slug": "([^"]+)"/g)].map((m) => m[1])
    for (const route of ['list', 'notes', ...slugs.map((s) => `work/${s}`)]) {
      mkdirSync(resolve(out, route), { recursive: true })
      copyFileSync(index, resolve(out, route, 'index.html'))
    }
    copyFileSync(index, resolve(out, '404.html'))
  },
})

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: command === 'build' ? BASE : '/',
  plugins: [react(), spaFallback()],
  build: { chunkSizeWarningLimit: 800 },
}))
