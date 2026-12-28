import { expect, it } from 'vitest'

import { payment } from './payment.ts'

it('el IBAN tiene bien los dígitos de control', () => {
  const iban = payment.iban.replaceAll(' ', '')
  const digits = Array.from(iban.slice(4) + iban.slice(0, 4))
    .map((character) => Number.parseInt(character, 36))
    .join('')
  expect(iban).toHaveLength(24)
  expect(BigInt(digits) % 97n).toBe(1n)
})
