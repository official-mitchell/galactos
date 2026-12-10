/* 2026-12-09: v2 recognition is six visible signals and a way out. No meter. */
import { expect, test } from '@playwright/test'

test('recognition shows six signals without a click', async ({ page }) => {
  await page.goto('/?motion=final#section-recognition')
  await page.waitForFunction(() => document.documentElement.dataset.galactosReady === 'true')
  const section = page.locator('#section-recognition')
  await expect(section.getByRole('listitem')).toHaveCount(6)
  await expect(section.getByText("You probably don't need us if")).toBeVisible()
  await expect(section.locator('[data-meter-step]')).toHaveCount(0)
})
