import { useEffect, useState } from 'react'

import { text } from '../text.ts'

/** En el móvil, un botón fijo que aparece cuando no se ve otra forma de donar (`data-donate`). */
export function StickyDonate() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const visible = new Set<Element>()
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (isIntersecting) visible.add(target)
        else visible.delete(target)
      }
      setShown(visible.size === 0)
    })
    for (const element of document.querySelectorAll('[data-donate]')) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  if (!shown) return null
  return (
    <a
      href="#donar"
      className="button fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] bg-gold text-navy shadow-card lg:hidden"
    >
      {text.donate}
    </a>
  )
}
