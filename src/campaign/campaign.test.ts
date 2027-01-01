import { describe, expect, it } from 'vitest'

import { expenses } from '../story/content.ts'
import data from './campaign.json'
import { addDonations, parseCampaign, shareOfGoal } from './campaign.ts'

const valid = { goal: 2605, raised: 0, donors: 0, updatedAt: null, news: null }

describe('datos publicados', () => {
  it('la campaña es válida', () => {
    expect(parseCampaign(data)).toEqual(data)
  })

  it('los gastos suman el objetivo', () => {
    expect(expenses.reduce((sum, { amount }) => sum + amount, 0)).toBe(data.goal)
  })
})

describe('parseCampaign', () => {
  it.each([
    [{ ...valid, raised: -1 }, /recaudado/],
    [{ ...valid, raised: '100' }, /recaudado/],
    [{ ...valid, goal: 0 }, /objetivo/],
    [{ ...valid, donors: 1.5 }, /donantes/],
    [{ ...valid, updatedAt: '2026-02-30' }, /fecha/],
    [{ ...valid, news: 'a'.repeat(281) }, /novedad/],
    [null, /objeto/],
  ])('rechaza %j', (invalid, message) => {
    expect(() => parseCampaign(invalid)).toThrow(message)
  })
})

it('suma los donativos con tarjeta sin perder céntimos', () => {
  expect(addDonations({ ...valid, raised: 0.1 }, 0.2).raised).toBe(0.3)
})

describe('shareOfGoal', () => {
  it('no pasa del total', () => {
    expect(shareOfGoal(1302.5, 2605)).toBe(0.5)
    expect(shareOfGoal(3000, 2605)).toBe(1)
  })
})
