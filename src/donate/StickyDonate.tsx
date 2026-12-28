import { useEffect, useState } from 'react'

import { text } from '../text.ts'

interface StickyDonateProps {
  /** El `id` de lo que ya lleva un botón de donar: hasta dejarlo atrás, el fijo sobra. */
  after: string
  /** El `id` de la sección a la que lleva: al llegar a ella, el fijo se va. */
  until: string
}

const FAR = '1000000px'

/** Avisa cada vez que un elemento entra o sale de la pantalla, ampliada con `rootMargin`. */
function watch(id: string, rootMargin: string, onChange: (inside: boolean) => void): () => void {
  const element = document.getElementById(id)
  if (!element) return () => {}
  const observer = new IntersectionObserver(
    (entries) => onChange(entries.at(-1)?.isIntersecting ?? false),
    { rootMargin },
  )
  observer.observe(element)
  return () => observer.disconnect()
}

/** En el móvil, un botón fijo entre la tarjeta de lo recaudado y la sección de donar. */
export function StickyDonate({ after, until }: StickyDonateProps) {
  const [passed, setPassed] = useState(false)
  const [arrived, setArrived] = useState(false)

  // Con la pantalla ampliada sin fin hacia abajo, `after` solo sale al quedar por encima. Con la
  // ampliada hacia arriba, `until` entra al llegar y ya no sale. Así aciertan también los saltos.
  useEffect(() => watch(after, `0px 0px ${FAR} 0px`, (inside) => setPassed(!inside)), [after])
  useEffect(() => watch(until, `${FAR} 0px 0px 0px`, setArrived), [until])

  if (!passed || arrived) return null
  return (
    <a
      href={`#${until}`}
      className="button fixed inset-x-5 bottom-[max(1rem,env(safe-area-inset-bottom))] bg-gold text-navy shadow-card lg:hidden"
    >
      {text.donate}
    </a>
  )
}
