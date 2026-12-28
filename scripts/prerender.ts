/**
 * Mete en dist/index.html la página ya dibujada: se ve antes de que cargue el JavaScript, y también
 * sin él. Es el último paso de `npm run build`.
 */
import { readFileSync, rmSync, writeFileSync } from 'node:fs'

const MARK = '<!--app-->'
const page = new URL('../dist/index.html', import.meta.url)
const bundle = new URL('../.prerender/', import.meta.url)

const { render } = (await import(new URL('prerender.js', bundle).href)) as { render: () => string }
const html = readFileSync(page, 'utf8')
if (!html.includes(MARK)) throw new Error(`Falta ${MARK} en index.html`)

writeFileSync(
  page,
  html.replace(MARK, () => render()),
)
rmSync(bundle, { recursive: true })
