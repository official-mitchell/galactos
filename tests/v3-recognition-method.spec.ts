import { expect, test } from "@playwright/test"

test("symptoms are visible and keyboard users can inspect each question", async ({
  page,
}) => {
  await page.goto("/")
  const signals = page.locator(".signals details")
  await expect(signals).toHaveCount(6)
  for (const item of await signals.all()) {
    const summary = item.locator("summary")
    await expect(summary).toBeVisible()
    await summary.press("Enter")
    await expect(item.locator("p")).toBeVisible()
    await summary.press("Space")
    await expect(item.locator("p")).toBeHidden()
  }
})
test("the method adds evidence cumulatively, pauses, and supports an immediate full view", async ({
  page,
}) => {
  await page.goto("/method#section-method")
  const guide = page.locator(".guided")
  await expect(guide.locator("[data-known=true]")).toHaveCount(2, {
    timeout: 8500,
  })
  await page.locator('#section-method [aria-label="Pause animation"]').click()
  await expect(
    page.locator('#section-method [aria-label="Resume animation"]'),
  ).toBeVisible()
  await guide.getByText("Show All Evidence").click()
  await expect(guide.locator("[data-known=true]")).toHaveCount(6)
  await expect(guide).toContainText("Unconfirmed")
})
