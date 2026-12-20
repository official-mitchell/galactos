/* 2026-12-18: Check the visible file coverage labels and phone hero spacing.
   2026-12-17: MAX-1581 and MAX-1582 verify the live section removal and file-table hierarchy. */
import { expect, test } from '@playwright/test'

test('the invitation follows Diagnostic artifacts without a live Approach anchor', async ({ page }) => {
  await page.goto('/?motion=final&shot=1')

  await expect(page.locator('#section-artifacts + #section-cta')).toBeVisible()
  await expect(page.locator('#section-credibility, a[href="#section-credibility"], [data-spine-section="section-credibility"]')).toHaveCount(0)
})

test('Deliverables starts with the approved headline and captions the table below the rows', async ({ page }) => {
  await page.goto('/?motion=final&shot=1')

  const section = page.locator('#section-deliverables')
  const headings = section.getByRole('heading')
  await expect(headings).toHaveText([
    'Plain files your engineers can read, compare, and keep.',
    '“Our team and eval tools already do this”',
  ])
  await expect(section.getByText('Done When Both Are True')).toHaveCount(0)
  await expect(section.getByText('These Do Not Prove It')).toHaveCount(0)
  await expect(section.getByText('They may. Eval tools run tests.', { exact: false })).toBeVisible()

  const table = section.getByRole('table', {
    name: 'What the diagnostic includes, and what the optional sprint adds',
  })
  const caption = table.locator('caption')
  await expect(caption).toBeVisible()
  const lastRow = await table.locator('tbody tr').last().boundingBox()
  const captionBox = await caption.boundingBox()
  expect(lastRow).not.toBeNull()
  expect(captionBox).not.toBeNull()
  expect(captionBox!.y).toBeGreaterThanOrEqual(lastRow!.y + lastRow!.height - 1)

  const rows = table.locator('tbody tr')
  await expect(rows.first().locator('td').nth(1).getByText('Yes', { exact: true })).toBeVisible()
  await expect(rows.first().locator('td').nth(1).getByText('Yes', { exact: true })).not.toHaveClass(/visually-hidden/)
  await expect(rows.nth(4).locator('td').nth(1).getByText('No', { exact: true })).toBeVisible()
})

test('phone hero starts near the compact header without removing either CTA', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/?motion=final&shot=1')

  const header = page.locator('.page-frame > header')
  const hero = page.locator('#section-hero')
  const eyebrow = hero.locator('.hero-eyebrow')
  await expect(header).toBeVisible()
  await expect(eyebrow).toBeVisible()
  const [headerBox, eyebrowBox] = await Promise.all([
    header.boundingBox(),
    eyebrow.boundingBox(),
  ])
  expect(eyebrowBox!.y - (headerBox!.y + headerBox!.height)).toBeLessThan(96)
  await expect(header.getByRole('link', { name: 'Walk Me Through the Workflow' })).toHaveCount(0)
  await expect(hero.getByRole('link', { name: 'Walk me through the workflow' })).toBeVisible()
})
