/* 2026-12-17: MAX-1581 and MAX-1582 verify the live section removal and file-table hierarchy. */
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
})
