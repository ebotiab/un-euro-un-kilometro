import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'

import { App } from './App.tsx'

/** La página en HTML, para scripts/prerender.ts. */
export const render = (): string =>
  renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  )
