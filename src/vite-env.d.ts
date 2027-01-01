/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL: string
  readonly VITE_LIVE: import('./live/config.ts').LiveConfig | null
}
