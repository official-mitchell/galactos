/* 2026-12-17: MAX-1583 keeps the six Method steps and removes the archived citation.
   2026-12-09: the old two-lane standard section is off the page. Method shows six steps. */
import { expect, test } from '@playwright/test'

test('method shows six steps without the archived research note', async ({ page }) => {
  await page.goto('/?motion=final#section-method')
  await page.waitForFunction(() => document.documentElement.dataset.galactosReady === 'true')
  const section = page.locator('#section-method')
  await expect(section.locator('.timeline button')).toHaveCount(6)
  await expect(section.locator('[data-evidence="E1"]')).toHaveCount(0)
})
