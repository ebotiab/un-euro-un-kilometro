export interface Donation {
  name: string | null
  amount: number
  at: string
}

export interface Donations {
  total: number
  latest: Donation[]
}

/** Con la hora en que llegaron, para decir hace cuánto fue cada uno. */
export interface LiveDonations extends Donations {
  receivedAt: number
}

const isAmount = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= 0

function isDonation(value: unknown): value is Donation {
  if (typeof value !== 'object' || value === null) return false
  const { name, amount, at } = value as Record<string, unknown>
  return (
    (name === null || typeof name === 'string') &&
    isAmount(amount) &&
    typeof at === 'string' &&
    !Number.isNaN(Date.parse(at))
  )
}

/** Comprueba la respuesta de la función. Si no se entiende, null: la web sigue con lo que tiene. */
export function parseDonations(data: unknown): Donations | null {
  if (typeof data !== 'object' || data === null) return null
  const { total, latest } = data as Record<string, unknown>
  if (!isAmount(total) || !Array.isArray(latest) || !latest.every(isDonation)) return null
  return { total, latest }
}

const relative = new Intl.RelativeTimeFormat('es-ES', { numeric: 'auto' })

/** «ahora», «hace 5 minutos», «hace 3 horas», «ayer». */
export function timeAgo(at: string, now: number): string {
  const minutes = Math.max(0, Math.floor((now - Date.parse(at)) / 60_000))
  if (minutes < 1) return 'ahora'
  if (minutes < 60) return relative.format(-minutes, 'minute')
  if (minutes < 24 * 60) return relative.format(-Math.floor(minutes / 60), 'hour')
  return relative.format(-Math.floor(minutes / 60 / 24), 'day')
}
