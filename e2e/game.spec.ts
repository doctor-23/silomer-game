import { expect, test } from '@playwright/test'

test('win flow', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => {
    // @ts-expect-error test hook
    window.__FORCE_POWER__ = 1
  })

  await page.getByTestId('primary').click()
  await page.getByTestId('primary').click()
  await expect(page.getByTestId('copy')).toContainText('ВОТ ЭТО СИЛА')
})

test('lose flow', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => {
    // @ts-expect-error test hook
    window.__FORCE_POWER__ = 0.2
  })

  await page.getByTestId('primary').click()
  await page.getByTestId('primary').click()
  await expect(page.getByTestId('copy')).toContainText('Неплохо')
})

