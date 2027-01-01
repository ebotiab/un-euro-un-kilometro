// Los textos que se repiten o que buscan las pruebas de navegador. Los párrafos de la historia
// están en su componente (src/story/Story.tsx).

/** Cómo se escriben fechas y números (src/lib/format.ts). */
export const LOCALE = 'es-ES'

export const text = {
  title: 'Un euro, un kilómetro: llevemos una ambulancia a Ucrania',
  foundation: 'Fundación Near You',
  donate: 'Donar ahora',
  share: 'Compartir',
  shareOnWhatsApp: 'Compartir por WhatsApp',
  shareMessage: (url: string) =>
    `Llevamos una ambulancia a la frontera de Ucrania con la Fundación Near You. Un euro, un kilómetro. ¿Cuántos te apuntas? ${url}`,
  fundraising: 'Recaudación',
  raisedOf: (goal: string) => `recaudados de ${goal}`,
  progress: 'Parte del objetivo recaudada',
  notStarted: 'La ambulancia espera en Barcelona. El primer donativo la pone en marcha.',
  donors: (count: number) => (count === 1 ? '1 donante.' : `${count} donantes.`),
  missing: (amount: string) => `Faltan ${amount}.`,
  goalReached: '¡Objetivo cumplido!',
  updated: (date: string) => `Actualizado el ${date}.`,
  updatedLive: (date: string) =>
    `Los donativos con tarjeta salen al momento. El resto, hasta el ${date}.`,
  latestDonations: 'Últimos donativos con tarjeta',
  anonymous: 'Anónimo',
  seeMore: 'Ver más',
  donateByCard: (amount: string) => `Donar ${amount} con tarjeta`,
  latestNews: 'Última novedad',
  map: 'Mapa de la ruta de Barcelona a la frontera de Ucrania',
  howMany: '¿Cuántos kilómetros te apuntas?',
  amount: 'Importe',
  amountResult: (amount: string, km: number, cost: string) =>
    `${amount} son ${km} km. Si desgravas, te cuestan ${cost}.`,
  copy: 'Copiar',
  copied: 'Copiado',
  copyFailed: 'Cópialo a mano',
  around: (amount: string) => `unos ${amount}`,
  upTo: (amount: string) => `hasta ${amount}`,
} as const
