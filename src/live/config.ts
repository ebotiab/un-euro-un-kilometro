/** Donar con tarjeta y ver los donativos al momento. Apagado mientras falte una dirección. */
export interface LiveConfig {
  /** Enlace de pago de Stripe de la fundación (https://buy.stripe.com/…). */
  paymentLink: string
  /** Función que lee los donativos (server/api/donaciones.ts). */
  donationsUrl: string
}

/** Las variables de entorno mandan, para probarlo antes de encenderlo en live.json. */
export function readLiveConfig(
  file: LiveConfig,
  env: Record<string, string | undefined>,
): LiveConfig | null {
  const paymentLink = env.LIVE_PAYMENT_LINK ?? file.paymentLink
  const donationsUrl = env.LIVE_DONATIONS_URL ?? file.donationsUrl
  if (!paymentLink && !donationsUrl) return null
  for (const url of [paymentLink, donationsUrl])
    if (!/^https:\/\/[\w.-]+\/[\w/-]+$/.test(url)) throw new Error(`Dirección no válida: «${url}»`)
  return { paymentLink, donationsUrl }
}

/** El enlace de pago con el importe ya puesto, en céntimos, y en español. */
export const cardUrl = (paymentLink: string, euros: number): string =>
  `${paymentLink}?prefilled_amount=${Math.round(euros * 100)}&locale=es`
