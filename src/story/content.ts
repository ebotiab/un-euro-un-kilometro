export interface Volunteer {
  name: string
  role: string
  /** Archivo de public/voluntarios/. Sin foto se muestra la inicial. */
  photo?: string
}

export const volunteers: Volunteer[] = [
  { name: 'Enrique', role: 'Conduce hasta la frontera', photo: 'enrique.jpg' },
  { name: 'Edu', role: 'Conduce hasta la frontera', photo: 'edu.jpg' },
  { name: 'Dani', role: 'Conduce hasta la frontera', photo: 'dani.jpg' },
  { name: 'Diego', role: 'Ayuda a traerla desde Sevilla', photo: 'diego.jpg' },
]

export interface Expense {
  label: string
  amount: number
  /** Sin precio cerrado: «unos» si se conoce más o menos, «hasta» si es lo que queda para ello. */
  estimate?: 'around' | 'upTo'
}

/** Estimaciones de diciembre de 2026. Suman el objetivo de la campaña. */
export const expenses: Expense[] = [
  { label: 'Gasóleo', amount: 759 },
  { label: 'Dos noches de alojamiento', amount: 300, estimate: 'around' },
  { label: 'Trenes y avión', amount: 397 },
  { label: 'Peajes y viñetas', amount: 219 },
  { label: 'Neumáticos de nieve, aduana y comidas', amount: 930, estimate: 'upTo' },
]
