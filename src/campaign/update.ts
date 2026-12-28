import { parseEuros } from '../lib/format.ts'
import { type Campaign, parseCampaign } from './campaign.ts'

/** Lo que se escribe a mano al actualizar. Vacío significa «déjalo como está», salvo el total. */
export interface CampaignUpdate {
  total: string
  donors?: string | undefined
  news?: string | undefined
}

const madridDay = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Madrid' })

/** Aplica una actualización y falla con un mensaje claro si algo no se entiende. */
export function updateCampaign(
  current: Campaign,
  { total, donors = '', news = '' }: CampaignUpdate,
  now: Date,
): Campaign {
  const raised = parseEuros(total)
  if (raised === null) throw new Error(`No entiendo el total «${total}». Ejemplo: 350,50`)
  return parseCampaign({
    ...current,
    raised,
    donors: donors.trim() ? Number(donors) : current.donors,
    news: news.trim() || current.news,
    updatedAt: madridDay.format(now),
  })
}
