import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

import data from '../src/campaign/campaign.json' with { type: 'json' }
import { formatEuros } from '../src/lib/format.ts'
import { payment } from '../src/donate/payment.ts'
import { text } from '../src/text.ts'
import { mockDonations } from './live.ts'

test.beforeEach(async ({ page }) => {
  const problems: string[] = []
  page.on('pageerror', (error) => problems.push(error.message))
  page.on('console', (message) => {
    if (message.type() === 'error') problems.push(message.text())
  })
  await mockDonations(page, { total: 0, count: 0, latest: [] })
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(text.title)
  expect(problems).toEqual([])
})

test('enseña lo recaudado y el objetivo', async ({ page }) => {
  const card = page.getByRole('complementary', { name: text.fundraising })
  await expect(card).toContainText(formatEuros(data.raised))
  await expect(card).toContainText(text.raisedOf(formatEuros(data.goal)))
  await expect(page.getByRole('img', { name: text.map })).toBeVisible()
})

test('calcula los kilómetros y lo que cuesta después de desgravar', async ({ page }) => {
  await page.getByRole('button', { name: formatEuros(100) }).click()
  await expect(
    page.getByText(text.amountResult(formatEuros(100), 100, formatEuros(20))),
  ).toBeVisible()
})

test('copia el número de cuenta sin espacios', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write'])
  await page.getByRole('button', { name: `${text.copy} el número de cuenta` }).click()
  await expect(
    page.getByRole('button', { name: `${text.copied} el número de cuenta` }),
  ).toBeVisible()
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    payment.iban.replaceAll(' ', ''),
  )
})

test.describe('botón fijo del móvil', () => {
  test.skip(({ isMobile }) => !isMobile, 'Solo existe en el móvil')

  // Distintos altos: con la barra del navegador, la tarjeta puede asomar sin que se vea su botón.
  for (const height of [500, 600, 660, 720, 850]) {
    test(`no tapa la tarjeta en una pantalla de ${height} px de alto`, async ({ page }) => {
      await page.setViewportSize({ width: 393, height })
      const card = page.getByRole('complementary', { name: text.fundraising })
      const donateLinks = page.getByRole('link', { name: text.donate })
      await page.evaluate(() => new Promise((done) => setTimeout(done, 200)))
      await expect(donateLinks).toHaveCount(1)
      await card.getByRole('progressbar').scrollIntoViewIfNeeded()
      await expect(donateLinks).toHaveCount(1)
    })
  }

  test('aparece al pasar la tarjeta y se va al llegar a donar', async ({ page }) => {
    const donateLinks = page.getByRole('link', { name: text.donate })
    await page.getByText('A qué va cada euro').scrollIntoViewIfNeeded()
    await expect(donateLinks).toHaveCount(2)
    await donateLinks.last().click()
    await expect(page.getByRole('heading', { name: text.howMany })).toBeInViewport()
    await expect(donateLinks).toHaveCount(1)
    await page.evaluate(() => window.scrollTo({ top: 1e6, behavior: 'instant' }))
    await page.evaluate(() => new Promise((done) => setTimeout(done, 200)))
    await expect(donateLinks).toHaveCount(1)
  })
})

test('cabe en la pantalla y es accesible', async ({ page }) => {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
  expect(overflow).toBe(0)
  const { violations } = await new AxeBuilder({ page }).analyze()
  expect(violations).toEqual([])
})

test.describe('sin JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('la página se lee y se puede donar', async ({ page }) => {
    await expect(page.getByText(payment.iban)).toBeVisible()
  })
})
