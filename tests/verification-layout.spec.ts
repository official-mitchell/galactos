/* 2026-12-17: MAX-1589 checks clear evidence diagram routes and phone/tablet fit. */
import { expect, test } from '@playwright/test'

test('evidence routes and labels have their own space', async ({ page }) => {
  await page.goto('/?motion=final&shot=1#section-verification')
  const section = page.locator('#section-verification')
  const exhibit = section.locator('.s4-evidence')
  await expect(exhibit.getByText('Local evidence', { exact: true })).toBeVisible()
  await expect(exhibit.getByText('Terminal evidence', { exact: true })).toBeVisible()
  await expect(exhibit.getByText('Verification begins where local success ends.')).toBeVisible()

  const violations = await exhibit.evaluate((el) => {
    const text = [...el.querySelectorAll('.s4-node-label, .s4-rail span')]
      .map((label) => ({ name: label.textContent, rect: label.getBoundingClientRect() }))
    const arrows = [...el.querySelectorAll('svg[data-evidence-route]')].map((svg) => svg.getBoundingClientRect())
    const intersect = (a: DOMRect, b: DOMRect) =>
      a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top
    return [
      ...text.flatMap(({ name, rect }, i) => [
        ...text.slice(i + 1).filter((other) => intersect(rect, other.rect)).map((other) => `${name} / ${other.name}`),
        ...arrows.filter((arrow) => intersect(rect, arrow)).map(() => `${name} / connector`),
      ]),
      ...arrows.flatMap((rect, i) => arrows.slice(i + 1).filter((other) => intersect(rect, other)).map(() => 'connector / connector')),
    ]
  })
  expect(violations).toEqual([])
  expect(await section.evaluate((el) => el.scrollWidth - el.clientWidth)).toBeLessThanOrEqual(1)
})
