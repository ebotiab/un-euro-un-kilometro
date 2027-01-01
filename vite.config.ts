import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

import { readLiveConfig } from './src/live/config.ts'
import liveFile from './src/live/live.json' with { type: 'json' }

// Dirección pública de la web, para compartirla y para la imagen que enseña WhatsApp. El CI la
// calcula (.github/workflows/ci.yml); con un dominio propio basta con cambiar SITE_URL allí.
const siteUrl = process.env.SITE_URL ?? 'https://ebotiab.github.io/un-euro-un-kilometro/'

const live = readLiveConfig(liveFile, process.env)

const contentSecurityPolicy = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  // Lo único que se pide fuera: los donativos con tarjeta, si están encendidos.
  ...(live ? [`connect-src ${live.donationsUrl}`] : []),
  "base-uri 'none'",
  "form-action 'none'",
].join('; ')

/** Completa la cabecera: la dirección pública y, en producción, la política de seguridad. */
function documentHead(): Plugin {
  return {
    name: 'document-head',
    transformIndexHtml: (html, { server }) => ({
      html: html.replaceAll('%SITE_URL%', siteUrl),
      tags: server
        ? []
        : [
            {
              tag: 'meta',
              attrs: { 'http-equiv': 'Content-Security-Policy', content: contentSecurityPolicy },
              injectTo: 'head-prepend',
            },
          ],
    }),
  }
}

export default defineConfig({
  // Rutas relativas: la misma compilación sirve en GitHub Pages, en Vercel o en un dominio propio.
  base: './',
  plugins: [react(), tailwindcss(), documentHead()],
  define: {
    'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl),
    'import.meta.env.VITE_LIVE': JSON.stringify(live),
  },
  build: { assetsInlineLimit: 0 },
  // Pruebas unitarias junto al código (*.test.ts). Las de navegador están en e2e/.
  test: { include: ['{src,server}/**/*.test.ts'], environment: 'node' },
})
