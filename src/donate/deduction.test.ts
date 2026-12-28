import { expect, it } from 'vitest'

import { costAfterDeduction } from './deduction.ts'

it.each([
  [12, 2.4],
  [50, 10],
  [250, 50],
  [500, 200],
])('donar %d € acaba costando %d €', (amount, cost) => {
  expect(costAfterDeduction(amount)).toBe(cost)
})
