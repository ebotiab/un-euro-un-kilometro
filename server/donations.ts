/** Lo que se publica de los donativos con tarjeta. Nada más sale de Stripe. */
export interface PublicDonation {
  /** El nombre que escribió quien dona, o null si prefiere no salir. */
  name: string | null
  /** En euros, descontado lo devuelto. */
  amount: number
  /** Momento del pago, en ISO 8601. */
  at: string
}

export interface PublicDonations {
  total: number
  count: number
  latest: PublicDonation[]
}

/** La parte que usamos de una sesión de pago: https://docs.stripe.com/api/checkout/sessions/object */
export interface CheckoutSession {
  id: string
  created: number
  currency: string | null
  amount_total: number | null
  payment_status: string
  custom_fields: { key: string; text?: { value: string | null } | null }[]
  payment_intent: {
    metadata: Record<string, string>
    latest_charge: { amount_refunded: number; disputed: boolean } | null
  } | null
}

const NAME_MAX = 40
const LATEST_MAX = 50
/** El primer campo de texto del enlace de pago es el nombre para la web. */
const isName = ({ text }: CheckoutSession['custom_fields'][number]) => Boolean(text)

/** Limpia el nombre. Si trae un enlace, un correo o un número largo (DNI, teléfono), no sale. */
export function publicName(raw: string | null | undefined): string | null {
  const name = (raw ?? '')
    .normalize('NFC')
    .replaceAll(/[\p{C}\p{Zl}\p{Zp}]/gu, '')
    .replaceAll(/(\p{M}{2})\p{M}+/gu, '$1')
    .replaceAll(/\s+/g, ' ')
    .trim()
  if (!/\p{L}/u.test(name) || /@|:\/\/|\w\.\w{2,}|(?:\d[\s.-]?){6,}/u.test(name)) return null
  const letters = Array.from(new Intl.Segmenter('es').segment(name), ({ segment }) => segment)
  return letters.length > NAME_MAX ? `${letters.slice(0, NAME_MAX - 1).join('')}…` : name
}

/** Suma los pagos cobrados y deja solo lo que se puede publicar. */
export function summarize(sessions: CheckoutSession[]): PublicDonations {
  const paid = sessions
    .filter(({ payment_status, currency }) => payment_status === 'paid' && currency === 'eur')
    .flatMap((session) => {
      const charge = session.payment_intent?.latest_charge
      const cents = (session.amount_total ?? 0) - (charge?.amount_refunded ?? 0)
      if (cents <= 0 || charge?.disputed) return []
      // Para quitar un nombre: añadir el metadato «ocultar» al pago en el panel de Stripe.
      const hidden = 'ocultar' in (session.payment_intent?.metadata ?? {})
      const name = hidden ? null : publicName(session.custom_fields.find(isName)?.text?.value)
      return [{ name, cents, created: session.created }]
    })
    .toSorted((a, b) => b.created - a.created)

  return {
    total: paid.reduce((sum, { cents }) => sum + cents, 0) / 100,
    count: paid.length,
    latest: paid.slice(0, LATEST_MAX).map(({ name, cents, created }) => ({
      name,
      amount: cents / 100,
      at: new Date(created * 1000).toISOString(),
    })),
  }
}

interface StripeList {
  data: CheckoutSession[]
  has_more: boolean
}

/** Lee de Stripe todos los pagos completados del enlace, y solo los de ese enlace. */
export async function fetchSessions(
  key: string,
  paymentLink: string,
  request: typeof fetch = fetch,
): Promise<CheckoutSession[]> {
  const sessions: CheckoutSession[] = []
  for (;;) {
    const query = new URLSearchParams({
      payment_link: paymentLink,
      status: 'complete',
      limit: '100',
      'expand[]': 'data.payment_intent.latest_charge',
    })
    const last = sessions.at(-1)
    if (last) query.set('starting_after', last.id)
    const response = await request(`https://api.stripe.com/v1/checkout/sessions?${query}`, {
      headers: { Authorization: `Bearer ${key}` },
      signal: AbortSignal.timeout(8000),
    })
    if (!response.ok) throw new Error(`Stripe responde ${response.status}`)
    const page = (await response.json()) as StripeList
    sessions.push(...page.data)
    if (!page.has_more || page.data.length === 0) return sessions
  }
}

/** Solo valen claves restringidas: una clave secreta completa podría mover dinero. */
export function readConfig(env: Record<string, string | undefined>): {
  key: string
  paymentLink: string
} {
  const { STRIPE_KEY: key = '', STRIPE_PAYMENT_LINK: paymentLink = '' } = env
  if (!key.startsWith('rk_')) throw new Error('STRIPE_KEY debe ser una clave restringida (rk_…).')
  if (!paymentLink.startsWith('plink_')) throw new Error('STRIPE_PAYMENT_LINK debe ser plink_…')
  return { key, paymentLink }
}
