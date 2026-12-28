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
  /** `around`, cifra aproximada; `upTo`, sin precio: es lo que queda del objetivo para ello. */
  estimate?: 'around' | 'upTo'
}

/** Trenes y avión ya están gastados; el resto son estimaciones de diciembre de 2026. Suman el objetivo de la campaña. */
export const expenses: Expense[] = [
  { label: 'Gasóleo', amount: 759 },
  { label: 'Dos noches de alojamiento', amount: 200, estimate: 'around' },
  { label: 'Trenes y avión', amount: 446 },
  { label: 'Peajes y viñetas', amount: 219 },
  { label: 'Neumáticos de nieve, aduana y comidas', amount: 981, estimate: 'upTo' },
]
