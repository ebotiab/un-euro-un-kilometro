import type { Point } from './route.ts'

const WHEELS = [-25, 25]

export function Ambulance({ at: [x, y] }: { at: Point }) {
  return (
    <g transform={`translate(${x} ${y - 30}) scale(5.4)`}>
      <ellipse cy={2} rx={46} ry={5} fill="#0006" />
      <path d="M-44-6v-40q0-6 6-6h52q6 0 10 5l12 17 7 4q3 2 3 6v14z" fill="#f4c534" />
      <path d="M-44-6v-8h90v8z" fill="#b98a12" />
      <path d="M14-46h2q3 0 5 3l9 14H14z" fill="#1c3550" />
      <path d="M-44-26h58v6h-58z" fill="#e2483d" />
      <path d="M-17-45v16M-24-41l14 8M-24-33l14-8" stroke="#1f5fa8" strokeWidth={4.5} />
      <path d="M-6-57h16v5H-6z" fill="#4aa3ff" />
      {WHEELS.map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy={-6} r={9} fill="#0b1219" />
          <circle cx={cx} cy={-6} r={4} fill="#b9c5d0" />
        </g>
      ))}
    </g>
  )
}
