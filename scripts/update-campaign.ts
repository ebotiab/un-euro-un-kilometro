/**
 * Cambia lo recaudado en src/campaign/campaign.json.
 * Uso: TOTAL="350,50" DONANTES=12 NOVEDAD="Ya en Madrid" npm run actualizar
 */
import { readFileSync, writeFileSync } from 'node:fs'

import { parseCampaign } from '../src/campaign/campaign.ts'
import { updateCampaign } from '../src/campaign/update.ts'

const file = new URL('../src/campaign/campaign.json', import.meta.url)
const { TOTAL: total = '', DONANTES: donors, NOVEDAD: news } = process.env

const current = parseCampaign(JSON.parse(readFileSync(file, 'utf8')))
const updated = updateCampaign(current, { total, donors, news }, new Date())
writeFileSync(file, `${JSON.stringify(updated, null, 2)}\n`)
console.log(`Recaudado: ${updated.raised} € de ${updated.goal} €`)
