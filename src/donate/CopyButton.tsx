import { useEffect, useState } from 'react'

import { text } from '../text.ts'

const MESSAGE_MS = 2500

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [message, setMessage] = useState<string | null>(null)

  useEffect(() => {
    if (!message) return
    const timer = setTimeout(() => setMessage(null), MESSAGE_MS)
    return () => clearTimeout(timer)
  }, [message])

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setMessage(text.copied)
    } catch {
      setMessage(text.copyFailed)
    }
  }

  return (
    <button
      type="button"
      className="button min-h-11 bg-navy px-5 text-white hover:bg-navy-light"
      onClick={() => void copy()}
    >
      <span aria-live="polite">{message ?? text.copy}</span>
      <span className="sr-only"> {label}</span>
    </button>
  )
}
