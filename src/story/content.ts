export interface Volunteer {
  name: string
  role: string
  /** Archivo de public/voluntarios/. Sin foto se muestra la inicial. */
  photo?: string
}

export const volunteers: Volunteer[] = [
  { name: 'Enrique', role: 'Conduce hasta la frontera' },
  { name: 'Edu', role: 'Conduce hasta la frontera' },
  { name: 'Dani', role: 'Conduce hasta la frontera' },
  { name: 'Diego', role: 'Ayuda a traerla desde Sevilla' },
]

export interface Expense {
  label: string
  amount: number
  /** Todavía sin precio cerrado. */
  pending?: boolean
}

/** Estimaciones del 24 de diciembre de 2026. Suman el objetivo de la campaña. */
export const expenses: Expense[] = [
  { label: 'Gasóleo', amount: 759 },
  { label: 'Tres noches de alojamiento', amount: 437 },
  { label: 'Trenes y avión', amount: 397 },
  { label: 'Peajes y viñetas', amount: 219 },
  { label: 'Neumáticos de nieve, aduana y comidas', amount: 793, pending: true },
]
