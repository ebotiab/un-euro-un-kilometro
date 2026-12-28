import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

// Dirección pública de la web, para compartirla y para la imagen que enseña WhatsApp. Vercel dice
// cuál es su dominio de producción; SITE_URL manda sobre él y sirve para cualquier otro alojamiento.
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL
const siteUrl =
  process.env.SITE_URL ??
  (vercelDomain ? `https://${vercelDomain}/` : 'https://ebotiab.github.io/un-euro-un-kilometro/')

const contentSecurityPolicy = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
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
  define: { 'import.meta.env.VITE_SITE_URL': JSON.stringify(siteUrl) },
  build: { assetsInlineLimit: 0 },
  // Pruebas unitarias junto al código (*.test.ts). Las de navegador están en e2e/.
  test: { include: ['src/**/*.test.ts'], environment: 'node' },
})
