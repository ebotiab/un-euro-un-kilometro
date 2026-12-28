import { describe, expect, it } from 'vitest'

import { formatDay, formatEuros, parseEuros } from './format.ts'

describe('formatEuros', () => {
  it('escribe los importes en español', () => {
    expect(formatEuros(2605)).toBe('2.605\u00a0€')
    expect(formatEuros(1234.5)).toBe('1.234,50\u00a0€')
  })
})

describe('formatDay', () => {
  it('escribe el día y el mes', () => {
    expect(formatDay('2026-12-28')).toBe('28 de diciembre')
  })
})

describe('parseEuros', () => {
  it.each([
    ['350', 350],
    ['350,5 €', 350.5],
    ['1.234,50', 1234.5],
    ['1.234', 1234],
    ['350.50', 350.5],
    ['abc', null],
    ['', null],
    ['-5', null],
  ])('lee «%s»', (input, expected) => {
    expect(parseEuros(input)).toBe(expected)
  })
})
