export interface Campaign {
  goal: number;
  raised: number;
  donors: number;
  /** Fecha de la última actualización, AAAA-MM-DD. */
  updatedAt: string | null;
  news: string | null;
}

const NEWS_MAX = 280;

const isMoney = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= 0;

/** Comprueba los datos de la campaña y falla con un mensaje claro si algo no cuadra. */
export function parseCampaign(data: unknown): Campaign {
  if (typeof data !== 'object' || data === null) throw new Error('La campaña no es un objeto.');
  const { goal, raised, donors, updatedAt, news } = data as Record<string, unknown>;

  if (!isMoney(goal) || goal === 0) throw new Error('El objetivo debe ser mayor que cero.');
  if (!isMoney(raised)) throw new Error('El total recaudado debe ser un número, cero o más.');
  if (!isMoney(donors) || !Number.isInteger(donors))
    throw new Error('Los donantes deben ser un número entero.');
  if (updatedAt !== null && (typeof updatedAt !== 'string' || !isIsoDate(updatedAt)))
    throw new Error('La fecha debe tener el formato AAAA-MM-DD.');
  if (news !== null && (typeof news !== 'string' || news.length > NEWS_MAX))
    throw new Error(`La novedad debe ser un texto de hasta ${NEWS_MAX} caracteres.`);

  return { goal, raised, donors, updatedAt, news };
}

function isIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().startsWith(value);
}

/** Parte del objetivo ya cubierta, entre 0 y 1. */
export const progress = ({ raised, goal }: Pick<Campaign, 'raised' | 'goal'>): number =>
  Math.min(1, raised / goal);
