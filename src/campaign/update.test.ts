import { describe, expect, it } from 'vitest'

import { updateCampaign } from './update.ts'

const current = { goal: 2605, raised: 100, donors: 4, updatedAt: '2026-12-28', news: 'En Madrid' }
const now = new Date('2026-12-29T12:00:00Z')

describe('updateCampaign', () => {
  it('cambia el total, los donantes, la novedad y la fecha', () => {
    expect(
      updateCampaign(current, { total: '1.350,50 €', donors: '12', news: ' En Lyon ' }, now),
    ).toEqual({ goal: 2605, raised: 1350.5, donors: 12, updatedAt: '2026-12-29', news: 'En Lyon' })
  })

  it('deja los donantes y la novedad si vienen vacíos', () => {
    expect(updateCampaign(current, { total: '200', donors: '', news: ' ' }, now)).toMatchObject({
      raised: 200,
      donors: 4,
      news: 'En Madrid',
    })
  })

  it('usa el día de España, no el de UTC', () => {
    const afterMidnight = new Date('2026-12-31T23:30:00Z')
    expect(updateCampaign(current, { total: '200' }, afterMidnight).updatedAt).toBe('2027-01-01')
  })

  it.each([
    [{ total: 'abc' }, /total/],
    [{ total: '' }, /total/],
    [{ total: '200', donors: 'muchos' }, /donantes/],
    [{ total: '200', news: 'a'.repeat(281) }, /novedad/],
  ])('rechaza %j', (update, message) => {
    expect(() => updateCampaign(current, update, now)).toThrow(message)
  })
})
