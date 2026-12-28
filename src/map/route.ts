export type Point = readonly [x: number, y: number]

const distance = ([ax, ay]: Point, [bx, by]: Point): number => Math.hypot(bx - ax, by - ay)

/** El principio de una ruta, hasta la parte indicada (entre 0 y 1). Acaba justo en ese punto. */
export function routeUpTo(route: readonly Point[], fraction: number): Point[] {
  const [first, ...rest] = route
  if (!first) return []

  let total = 0
  let previous = first
  for (const point of rest) {
    total += distance(previous, point)
    previous = point
  }

  const covered: Point[] = [first]
  let left = total * Math.min(1, Math.max(0, fraction))
  previous = first
  for (const point of rest) {
    const step = distance(previous, point)
    if (step >= left) {
      const part = step === 0 ? 0 : left / step
      covered.push([
        previous[0] + (point[0] - previous[0]) * part,
        previous[1] + (point[1] - previous[1]) * part,
      ])
      break
    }
    covered.push(point)
    left -= step
    previous = point
  }
  return covered
}
