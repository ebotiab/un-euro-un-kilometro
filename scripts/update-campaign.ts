/**
 * Cambia lo recaudado en src/campaign/campaign.json.
 * Uso: TOTAL="350,50" DONANTES=12 NOVEDAD="Ya en Madrid" npm run actualizar
 */
import { readFileSync, writeFileSync } from 'node:fs'

import { parseCampaign } from '../src/campaign/campaign.ts'
import { parseEuros } from '../src/lib/format.ts'

const file = new URL('../src/campaign/campaign.json', import.meta.url)
const current = parseCampaign(JSON.parse(readFileSync(file, 'utf8')))
const { TOTAL = '', DONANTES = '', NOVEDAD = '' } = process.env

const raised = parseEuros(TOTAL)
if (raised === null) throw new Error(`No entiendo el total «${TOTAL}». Ejemplo: 350,50`)

const updated = parseCampaign({
  ...current,
  raised,
  donors: DONANTES.trim() ? Number(DONANTES) : current.donors,
  news: NOVEDAD.trim() || current.news,
  updatedAt: new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' }).format(new Date()),
})
writeFileSync(file, `${JSON.stringify(updated, null, 2)}\n`)
console.log(`Recaudado: ${updated.raised} € de ${updated.goal} €`)
