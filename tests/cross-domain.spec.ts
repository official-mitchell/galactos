/* 2026-12-17: MAX-1601 verifies shared line illustrations inside the preserved MAX-1594 structure. */
import { expect, test } from '@playwright/test'

test('six concepts follow the evidence exhibit inside the verification section', async ({ page }) => {
  await page.goto('/?motion=final#section-verification')
  await page.waitForFunction(() => document.documentElement.dataset.galactosReady === 'true')
  const section = page.locator('#section-verification')
  const concepts = section.locator('.exhibit + h3 + .trio')
  await expect(concepts.locator('b')).toHaveText([
    'Definition', 'Judgment', 'Follow-through', 'Authority', 'Execution', 'Change and visibility',
  ])
  await expect(concepts.locator('.rule')).toHaveCount(6)
  await expect(concepts.locator('.rule > svg')).toHaveCount(6)
  await expect(concepts.locator('img')).toHaveCount(0)
  await expect(section).not.toContainText('The case above illustrates why Definition and Execution matter.')
  await expect(page.locator('#section-failures, [href="#section-failures"], [data-spine-section="section-failures"]')).toHaveCount(0)
  await expect(page.locator('header a[href="#section-method"]').first()).toHaveAttribute('href', '#section-method')
  await expect(page.locator('main > #section-proof + #section-method')).toBeVisible()
  expect(await section.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1)
})
