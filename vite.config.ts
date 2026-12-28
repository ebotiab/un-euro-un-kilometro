import { defineConfig, type Plugin } from 'vite';

/** Dirección pública de la página. Solo hace falta para la imagen que enseña WhatsApp al compartir. */
const siteUrl = process.env.SITE_URL ?? 'https://ebotiab.github.io/un-euro-un-kilometro/';

const csp = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self'",
  "font-src 'self'",
  "base-uri 'none'",
  "form-action 'none'",
].join('; ');

/** Añade la política de seguridad (solo en producción) y las direcciones absolutas. */
const htmlHead = (): Plugin => ({
  name: 'html-head',
  transformIndexHtml: (html, ctx) => ({
    html: html.replaceAll('%SITE_URL%', siteUrl),
    tags: ctx.server
      ? []
      : [
          {
            tag: 'meta',
            attrs: { 'http-equiv': 'Content-Security-Policy', content: csp },
            injectTo: 'head-prepend',
          },
        ],
  }),
});

export default defineConfig({
  base: './',
  build: { assetsInlineLimit: 0 },
  define: { __SITE_URL__: JSON.stringify(siteUrl) },
  plugins: [htmlHead()],
});
