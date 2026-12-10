/* 2026-12-09: cross-domain examples leave the homepage. The failure map has six families. */
import { expect, test } from '@playwright/test'

test('failure map shows six families', async ({ page }) => {
  await page.goto('/?motion=final#section-failures')
  await page.waitForFunction(() => document.documentElement.dataset.galactosReady === 'true')
  const section = page.locator('#section-failures')
  await expect(section.getByRole('listitem')).toHaveCount(6)
  await expect(section.getByRole('heading', { name: 'Definition' })).toBeVisible()
})
