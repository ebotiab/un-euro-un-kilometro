import { describe, expect, it } from 'vitest'

import {
  type CheckoutSession,
  fetchSessions,
  publicName,
  readConfig,
  summarize,
} from './donations.ts'

const session = (over: Partial<CheckoutSession> = {}): CheckoutSession => ({
  id: 'cs_1',
  created: 1_798_800_000,
  currency: 'eur',
  amount_total: 2000,
  payment_status: 'paid',
  custom_fields: [{ key: 'nombre', text: { value: 'Ana' } }],
  payment_intent: { metadata: {}, latest_charge: { amount_refunded: 0, disputed: false } },
  ...over,
})
const charge = (amount_refunded: number, disputed = false, metadata = {}) => ({
  payment_intent: { metadata, latest_charge: { amount_refunded, disputed } },
})

describe('summarize', () => {
  it('suma en euros y pone primero lo último', () => {
    const later = session({ created: 1_798_800_060, amount_total: 1050, custom_fields: [] })
    expect(summarize([session(), later])).toEqual({
      total: 30.5,
      count: 2,
      latest: [
        { name: null, amount: 10.5, at: '2027-01-01T10:41:00.000Z' },
        { name: 'Ana', amount: 20, at: '2027-01-01T10:40:00.000Z' },
      ],
    })
  })

  it('no cuenta lo que no está cobrado, lo devuelto ni lo reclamado', () => {
    const none = [
      session({ payment_status: 'unpaid' }),
      session({ currency: 'usd' }),
      session(charge(2000)),
      session(charge(0, true)),
    ]
    expect(summarize(none)).toEqual({ total: 0, count: 0, latest: [] })
    expect(summarize([session(charge(500))]).total).toBe(15)
  })

  it('oculta el nombre si el pago lleva el metadato «ocultar»', () => {
    const [donation] = summarize([session(charge(0, false, { ocultar: 'sí' }))]).latest
    expect(donation).toMatchObject({ name: null, amount: 20 })
  })

  it('no deja salir nada más de Stripe', () => {
    const full = { ...session(), customer_details: { email: 'ana@example.com' } }
    expect(JSON.stringify(summarize([full]))).not.toMatch(/example|cs_1/)
  })
})

describe('publicName', () => {
  it.each([
    ['  Ana   Pérez ', 'Ana Pérez'],
    ['Familia Gil 2', 'Familia Gil 2'],
    ['Mª José y J. Luis', 'Mª José y J. Luis'],
    ['a\u202Eb\u0007c', 'abc'],
    ['ñ'.repeat(60), `${'ñ'.repeat(39)}…`],
  ])('deja %j en %j', (raw, expected) => expect(publicName(raw)).toBe(expected))

  it.each(['', '   ', '...', null, undefined, 'ana@example.com', 'https://x', 'mira spam.com'])(
    'no publica %j',
    (raw) => expect(publicName(raw)).toBeNull(),
  )
  it.each(['Ana 12345678Z', 'Ana 600 12 34 56'])('no publica DNI ni teléfonos: %j', (raw) =>
    expect(publicName(raw)).toBeNull(),
  )
})

describe('fetchSessions', () => {
  it('recorre todas las páginas del enlace', async () => {
    const urls: URL[] = []
    const fake = ((url: string) => {
      urls.push(new URL(url))
      const first = urls.length === 1
      return Promise.resolve(
        Response.json({ data: [session({ id: first ? 'cs_a' : 'cs_b' })], has_more: first }),
      )
    }) as typeof fetch
    const ids = (await fetchSessions('rk_test_x', 'plink_x', fake)).map(({ id }) => id)
    expect(ids).toEqual(['cs_a', 'cs_b'])
    expect(urls.map((url) => url.searchParams.get('starting_after'))).toEqual([null, 'cs_a'])
    expect(urls.every((url) => url.searchParams.get('payment_link') === 'plink_x')).toBe(true)
  })

  it('falla si Stripe falla, sin enseñar la clave', async () => {
    const fake = (() => Promise.resolve(new Response('', { status: 401 }))) as typeof fetch
    await expect(fetchSessions('rk_test_x', 'plink_x', fake)).rejects.toThrow(
      /^Stripe responde 401$/,
    )
  })
})

describe('readConfig', () => {
  it('rechaza una clave con acceso completo', () => {
    expect(() => readConfig({ STRIPE_KEY: 'sk_live_x', STRIPE_PAYMENT_LINK: 'plink_x' })).toThrow(
      /restringida/,
    )
    expect(() => readConfig({ STRIPE_KEY: 'rk_live_x' })).toThrow(/plink_/)
  })
})
