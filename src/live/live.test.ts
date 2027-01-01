import { describe, expect, it } from 'vitest'

import { type CheckoutSession, summarize } from '../../server/donations.ts'
import { cardUrl, readLiveConfig } from './config.ts'
import { parseDonations, timeAgo } from './donations.ts'

const off = { paymentLink: '', donationsUrl: '' }
const on = { paymentLink: 'https://buy.stripe.com/abc', donationsUrl: 'https://x.app/api/d' }

describe('readLiveConfig', () => {
  it('se apaga sin direcciones y las variables mandan', () => {
    expect(readLiveConfig(off, {})).toBeNull()
    expect(readLiveConfig(on, {})).toEqual(on)
    expect(
      readLiveConfig(off, {
        LIVE_PAYMENT_LINK: on.paymentLink,
        LIVE_DONATIONS_URL: on.donationsUrl,
      }),
    ).toEqual(on)
  })

  it.each([
    { ...on, donationsUrl: '' },
    { ...on, paymentLink: 'http://buy.stripe.com/abc' },
    { ...on, donationsUrl: "https://x.app/api; script-src 'unsafe-inline'" },
  ])('rechaza %j', (bad) => expect(() => readLiveConfig(bad, {})).toThrow(/no válida/))
})

it('lleva el importe a Stripe en céntimos', () => {
  expect(cardUrl(on.paymentLink, 20)).toBe(`${on.paymentLink}?prefilled_amount=2000&locale=es`)
})

describe('parseDonations', () => {
  it('entiende lo que publica el servidor', () => {
    const paid: CheckoutSession = {
      id: 'cs_1',
      created: 1_798_800_000,
      currency: 'eur',
      amount_total: 2000,
      payment_status: 'paid',
      custom_fields: [],
      payment_intent: null,
    }
    expect(parseDonations(summarize([paid]))).toMatchObject({ total: 20, latest: [{ amount: 20 }] })
  })

  it.each([
    null,
    { error: 'No disponible' },
    { total: -1, latest: [] },
    { total: 1, latest: [{ name: 3, amount: 1, at: '2027-01-01' }] },
    { total: 1, latest: [{ name: null, amount: 1, at: 'ayer' }] },
  ])('descarta %j', (bad) => expect(parseDonations(bad)).toBeNull())
})

it.each([
  ['2027-01-01T12:00:30Z', 'ahora'],
  ['2027-01-01T11:55:00Z', 'hace 5 minutos'],
  ['2027-01-01T09:00:00Z', 'hace 3 horas'],
  ['2026-12-31T11:00:00Z', 'ayer'],
])('timeAgo(%s) es «%s»', (at, expected) => {
  expect(timeAgo(at, Date.parse('2027-01-01T12:00:00Z'))).toBe(expected)
})
