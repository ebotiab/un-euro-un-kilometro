const FULL_RATE_LIMIT = 250;
const FULL_RATE = 0.8;
const REST_RATE = 0.4;

/**
 * Lo que acaba costando un donativo después de la deducción en el IRPF (Ley 49/2002):
 * 80 % de los primeros 250 € del año y 40 % del resto.
 */
export function costAfterDeduction(amount: number): number {
  const full = Math.min(amount, FULL_RATE_LIMIT);
  const rest = amount - full;
  return Math.round((amount - full * FULL_RATE - rest * REST_RATE) * 100) / 100;
}
