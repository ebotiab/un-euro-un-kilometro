import { describe, expect, it } from 'vitest'

import { type Point, routeUpTo } from './route.ts'

const route: Point[] = [
  [0, 0],
  [10, 0],
  [10, 30],
]

describe('routeUpTo', () => {
  it('empieza en la salida', () => {
    expect(routeUpTo(route, 0).at(-1)).toEqual([0, 0])
  })

  it('para a mitad de un tramo', () => {
    expect(routeUpTo(route, 0.5)).toEqual([
      [0, 0],
      [10, 0],
      [10, 10],
    ])
  })

  it('no pasa del destino', () => {
    expect(routeUpTo(route, 1.4).at(-1)).toEqual([10, 30])
  })

  it('acepta una ruta vacía', () => {
    expect(routeUpTo([], 0.5)).toEqual([])
  })
})
