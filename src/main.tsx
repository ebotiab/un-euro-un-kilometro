import '@fontsource-variable/quicksand'
import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'

import { App } from './App.tsx'
import './index.css'

const root = document.getElementById('root')
if (!root) throw new Error('Falta #root en index.html')

const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// En producción la página llega ya dibujada (scripts/prerender.ts); en desarrollo, vacía.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
