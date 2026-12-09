/* 2026-12-09: the old two-lane standard section is off the page. Method shows six steps. */
import { expect, test } from '@playwright/test'

test('method shows six steps and the one research note', async ({ page }) => {
  await page.goto('/?motion=final#section-method')
  await page.waitForFunction(() => document.documentElement.dataset.galactosReady === 'true')
  const section = page.locator('#section-method')
  await expect(section.getByRole('listitem')).toHaveCount(6)
  await expect(section.locator('[data-evidence="E1"]')).toBeVisible()
})
