/** Datos públicos de la fundación, los mismos que en https://wenearyou.org/donar. */
export const payment = {
  concept: 'UCRANIA',
  bizum: '13457',
  iban: 'ES11 0049 4288 1921 1403 1866',
  email: 'info@wenearyou.org',
} as const

export const suggestedAmounts = [12, 25, 50, 100, 250] as const
export const defaultAmount = 50
