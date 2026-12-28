import { text } from '../text.ts'
import { Ambulance } from './Ambulance.tsx'
import map from './map.json'
import { type Point, routeUpTo } from './route.ts'

// Coordenadas del mapa: proyección cónica, una unidad son 500 m (src/map/map.json).
const VIEW_BOX = '-1480 -1503 3810 2743'
const route = map.route as unknown as Point[]

interface City {
  name: string
  at: Point
  anchor: 'start' | 'end'
  /** Separación del punto, en alturas de letra. */
  dx: number
  dy: number
}

const cities: City[] = [
  { name: 'Barcelona', at: [-1138, 864], anchor: 'start', dx: 0.9, dy: 1.3 },
  { name: 'Lago Lemán', at: [-319, -211], anchor: 'end', dx: -0.8, dy: -0.5 },
  { name: 'Viena', at: [1089, -651], anchor: 'start', dx: 0.6, dy: 1.4 },
  { name: 'Frontera de Ucrania', at: [1989, -1128], anchor: 'end', dx: 0.6, dy: -1 },
]

interface RouteLineProps {
  points: readonly Point[]
  className: string
}

function RouteLine({ points, className }: RouteLineProps) {
  return (
    <polyline
      points={points.map((point) => point.join(',')).join(' ')}
      className={`fill-none [vector-effect:non-scaling-stroke] ${className}`}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  )
}

interface RouteMapProps {
  /** Parte de la ruta ya cubierta, entre 0 y 1. */
  done: number
  /** Hasta dónde llegaría con el donativo que se está eligiendo. */
  next: number
}

/** La ruta: en dorado lo recaudado, con la ambulancia en la punta, y en blanco lo que sumarías. */
export function RouteMap({ done, next }: RouteMapProps) {
  const covered = routeUpTo(route, done)
  const tip = covered.at(-1)
  return (
    <svg role="img" aria-label={text.map} viewBox={VIEW_BOX} className="w-full rounded-3xl bg-sea">
      <g className="stroke-navy stroke-[1.2px] [&>path]:[vector-effect:non-scaling-stroke]">
        <path d={map.land} className="fill-land" />
        <path d={map.ukraine} className="fill-ukraine" />
      </g>
      <RouteLine points={route} className="stroke-[#8fa3b6] stroke-[3px] [stroke-dasharray:1_8]" />
      {next > done && (
        <RouteLine points={routeUpTo(route, next)} className="stroke-cream stroke-[5px]" />
      )}
      {done > 0 && <RouteLine points={covered} className="stroke-gold stroke-[6px]" />}
      {cities.map(({ name, at: [x, y], anchor, dx, dy }) => (
        <g key={name} className="fill-cream">
          <circle cx={x} cy={y} r={34} />
          <text
            x={x}
            y={y}
            dx={`${dx}em`}
            dy={`${dy}em`}
            textAnchor={anchor}
            className="stroke-navy stroke-[24px] text-[138px] font-bold [paint-order:stroke] md:text-[82px]"
          >
            {name}
          </text>
        </g>
      ))}
      {tip && <Ambulance at={tip} />}
    </svg>
  )
}
