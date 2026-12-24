import { copyFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** Static hosts serve `404.html` (with a 404 status) for unknown paths; the app then renders its NotFound page. */
function notFoundPage(): Plugin {
  let outDir = 'dist'
  return {
    name: 'odylytics-404',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir)
    },
    async closeBundle() {
      await copyFile(resolve(outDir, 'index.html'), resolve(outDir, '404.html'))
    },
  }
}

/** Preloads the font the nav and headings use. More than one competes with the script for bandwidth and delays the first paint on phones. */
function preloadFonts(names: string[]): Plugin {
  return {
    name: 'odylytics-preload-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler(_html, { bundle }) {
        const files = Object.keys(bundle ?? {})
        return names.map((name) => {
          const file = files.find((item) => item.includes(`${name}-`) && item.endsWith('.woff2'))
          if (!file) throw new Error(`Font to preload not found in the build: ${name}`)
          return { tag: 'link', attrs: { rel: 'preload', href: `/${file}`, as: 'font', type: 'font/woff2', crossorigin: '' }, injectTo: 'head' as const }
        })
      },
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), notFoundPage(), preloadFonts(['hanken-grotesk-latin-wght-normal'])],
  // Hashed build files get their own folder, so vercel.json can cache them for good without touching public/assets.
  build: { assetsDir: '_app' },
})
