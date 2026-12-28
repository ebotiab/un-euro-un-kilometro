/** 1234.5 → «1.234,50 €»; 2605 → «2.605 €». */
export function euros(amount: number): string {
  const digits = Number.isInteger(amount) ? 0 : 2;
  const number = amount.toLocaleString('es-ES', {
    useGrouping: 'always',
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
  return `${number}\u00a0€`;
}

/** «2026-12-28» → «28 de diciembre». */
export function longDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  });
}

/** Lee importes escritos a la española: «1.234,50», «350», «350,5 €». Devuelve null si no lo entiende. */
export function parseEuros(text: string): number | null {
  let value = text.replace(/[\s€]/g, '');
  if (value.includes(',')) value = value.replaceAll('.', '').replace(',', '.');
  else if (/^\d{1,3}(\.\d{3})+$/.test(value)) value = value.replaceAll('.', '');
  return /^\d+(\.\d{1,2})?$/.test(value) ? Number(value) : null;
}
