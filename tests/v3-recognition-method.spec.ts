import { expect, test } from "@playwright/test"

test("symptoms are visible and keyboard users can inspect each question", async ({
  page,
}) => {
  await page.goto("/?motion=final")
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
test("recognition opens one card at a time and pauses for reading", async ({
  page,
}) => {
  test.setTimeout(60000)
  await page.clock.install()
  await page.goto("/")
  const cards = page.locator(".signals details")
  await cards.first().scrollIntoViewIfNeeded()
  await expect(cards.first()).toHaveAttribute("open", "")
  await page.clock.pauseAt(
    new Date(await page.evaluate(() => Date.now() + 300)),
  )
  await cards.first().hover()
  await page.clock.fastForward(4600)
  await expect(cards.first()).toHaveAttribute("open", "")
  await page.mouse.move(1, 1)
  await page.clock.fastForward(4600)
  await expect(cards.nth(1)).toHaveAttribute("open", "")
  await expect(page.locator(".signals details[open]")).toHaveCount(1)
  await cards.nth(2).locator("summary").click()
  await page.mouse.move(1, 1)
  await page.clock.fastForward(4600)
  await expect(cards.nth(2)).toHaveAttribute("open", "")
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
