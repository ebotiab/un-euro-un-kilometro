import { LOCALE } from '../text.ts'

/** 1234.5 → «1.234,50 €»; 2605 → «2.605 €». */
export function formatEuros(amount: number): string {
  const digits = Number.isInteger(amount) ? 0 : 2
  const number = amount.toLocaleString(LOCALE, {
    useGrouping: 'always',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })
  return `${number}\u00a0€`
}

const dayAndMonth = new Intl.DateTimeFormat(LOCALE, {
  day: 'numeric',
  month: 'long',
  timeZone: 'UTC',
})

/** «2026-12-28» → «28 de diciembre». */
export function formatDay(isoDate: string): string {
  return dayAndMonth.format(new Date(`${isoDate}T00:00:00Z`))
}

/** Lee importes escritos a la española: «1.234,50», «350», «350,5 €». Si no lo entiende, null. */
export function parseEuros(input: string): number | null {
  let value = input.replaceAll(/[\s€]/g, '')
  if (value.includes(',')) value = value.replaceAll('.', '').replace(',', '.')
  else if (/^\d{1,3}(\.\d{3})+$/.test(value)) value = value.replaceAll('.', '')
  return /^\d+(\.\d{1,2})?$/.test(value) ? Number(value) : null
}
