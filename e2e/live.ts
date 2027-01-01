import type { Page } from '@playwright/test'

import { readLiveConfig } from '../src/live/config.ts'
import file from '../src/live/live.json' with { type: 'json' }

/** Null si la tarjeta está apagada. */
export const live = readLiveConfig(file, process.env)

/** Responde en lugar del servidor: las pruebas nunca llaman a Stripe ni al de verdad. */
export async function mockDonations(page: Page, json: unknown, status = 200): Promise<void> {
  if (!live) return
  await page.route(live.donationsUrl, (route) =>
    route.fulfill({ status, json, headers: { 'Access-Control-Allow-Origin': '*' } }),
  )
}
