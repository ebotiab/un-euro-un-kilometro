import type { ReactNode } from 'react'

import { text } from '../text.ts'

const href = `https://wa.me/?text=${encodeURIComponent(text.shareMessage(import.meta.env.VITE_SITE_URL))}`

export function ShareLink({ className, children }: { className: string; children: ReactNode }) {
  return (
    <a className={className} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  )
}
