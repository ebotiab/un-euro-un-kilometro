import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

import data from '../src/campaign/campaign.json' with { type: 'json' }
import { formatEuros } from '../src/lib/format.ts'
import { cardUrl } from '../src/live/config.ts'
import { text } from '../src/text.ts'
import { live, mockDonations } from './live.ts'

test.skip(!live, 'La tarjeta está apagada (src/live/live.json)')

const donation = (name: string | null, amount: number, minutes: number) => ({
  name,
  amount,
  at: new Date(Date.now() - minutes * 60_000).toISOString(),
})
const latest = [
  donation('Ana <b>Pérez</b>', 20, 2),
  donation(null, 50, 40),
  ...Array.from({ length: 5 }, (_, index) => donation(`Nombre ${index}`, 10, 90 + index * 60)),
]

test('suma los donativos, enseña quién dona y es accesible', async ({ page }) => {
  await mockDonations(page, { total: 120, count: 7, latest })
  await page.goto('/')
  const card = page.getByRole('complementary', { name: text.fundraising })
  await expect(card).toContainText(formatEuros(data.raised + 120))
  await expect(card).toContainText('Ana <b>Pérez</b>')
  await expect(card).toContainText(text.anonymous)
  await expect(card.getByText('Nombre 4')).toBeHidden()
  await card.getByText(text.seeMore).click()
  await expect(card.getByText('Nombre 4')).toBeVisible()
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(overflow).toBe(0)
  const { violations } = await new AxeBuilder({ page }).analyze()
  expect(violations).toEqual([])
})

test('lleva a Stripe con el importe elegido', async ({ page }) => {
  await mockDonations(page, { total: 0, count: 0, latest: [] })
  await page.goto('/')
  await page.getByRole('button', { name: formatEuros(100) }).click()
  await expect(
    page.getByRole('link', { name: text.donateByCard(formatEuros(100)) }),
  ).toHaveAttribute('href', cardUrl(live?.paymentLink ?? '', 100))
})

test('si el servidor falla, se queda la cifra publicada', async ({ page }) => {
  await mockDonations(page, { error: 'No disponible' }, 502)
  const answered = page.waitForResponse(live?.donationsUrl ?? '')
  await page.goto('/')
  await answered
  const card = page.getByRole('complementary', { name: text.fundraising })
  await expect(card).toContainText(formatEuros(data.raised))
  await expect(card).not.toContainText(text.latestDonations)
})
