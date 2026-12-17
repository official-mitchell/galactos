/* 2026-12-17: The closing “you probably don’t need us” line is no longer on the page.
   2026-12-09: v2 recognition is six visible signals and a way out. No meter. */
import { expect, test } from '@playwright/test'

test('recognition shows six signals without a click', async ({ page }) => {
  await page.goto('/?motion=final#section-recognition')
  await page.waitForFunction(() => document.documentElement.dataset.galactosReady === 'true')
  const section = page.locator('#section-recognition')
  await expect(section.getByRole('listitem')).toHaveCount(6)
  await expect(section.getByText("You probably don't need us if")).toHaveCount(0)
  await expect(section.locator('[data-meter-step]')).toHaveCount(0)
})
