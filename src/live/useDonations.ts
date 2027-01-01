import { useEffect, useState } from 'react'

import { type LiveDonations, parseDonations } from './donations.ts'

const REFRESH_MS = 20_000

/** Los donativos con tarjeta, al día mientras se mira la página. Null hasta tenerlos. */
export function useDonations(url: string | undefined): LiveDonations | null {
  const [donations, setDonations] = useState<LiveDonations | null>(null)

  useEffect(() => {
    if (!url) return
    const abort = new AbortController()

    async function refresh(address: string) {
      if (document.hidden) return
      try {
        const response = await fetch(address, { signal: abort.signal, credentials: 'omit' })
        const latest = response.ok ? parseDonations(await response.json()) : null
        // Si falla, se queda lo último que se supo.
        if (latest) setDonations({ ...latest, receivedAt: Date.now() })
      } catch {
        // Sin conexión o servicio caído: la página sigue igual y lo vuelve a intentar.
      }
    }

    const update = () => void refresh(url)
    update()
    const timer = setInterval(update, REFRESH_MS)
    document.addEventListener('visibilitychange', update)
    return () => {
      abort.abort()
      clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [url])

  return donations
}
