import { expect, test } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.goto("/?motion=final")
})
test("six signals cover engineering, operations, support and founders", async ({
  page,
}) => {
  const cards = page.locator(".signals article")
  await expect(cards).toHaveCount(6)
  await expect(cards.locator("p")).toHaveText([
    "Engineering",
    "Engineering",
    "Engineering · Product",
    "Operations",
    "Support · CX",
    "Product · Founder",
  ])
})
test("every example opens and closes with keyboard controls", async ({
  page,
}) => {
  for (const summary of await page.locator(".signals summary").all()) {
    await summary.press("Enter")
    await expect(summary.locator("..")).toHaveAttribute("open", "")
    await summary.press("Space")
    await expect(summary.locator("..")).not.toHaveAttribute("open", "")
  }
})
test("touch can expose the support example", async ({ page }) => {
  await page.locator(".signals summary").nth(4).click()
  await expect(page.locator(".signals details[open]")).toContainText(
    "warehouse",
  )
})
test("method lets a reader go from verification to the cause and back", async ({
  page,
}) => {
  await page.locator(".timeline button").nth(2).click()
  await expect(page.locator(".viewer")).toContainText("Still active")
  await page.getByRole("button", { name: "Next", exact: true }).click()
  await expect(page.locator(".viewer")).toContainText(
    "Closure preceded verification",
  )
  await page.getByRole("button", { name: "Previous" }).click()
  await expect(page.locator(".viewer")).toContainText("Evidence map")
})
test("method playback advances, pauses, and stops at the sixth step", async ({
  page,
}) => {
  await page.clock.install()
  await page.getByRole("button", { name: "Play all six" }).click()
  await page.clock.fastForward(5400)
  await expect(page.locator(".viewer")).toContainText("Trace execution")
  await page.getByRole("button", { name: "Pause" }).click()
  await page.clock.fastForward(6000)
  await expect(page.locator(".viewer")).toContainText("Trace execution")
  await page.getByRole("button", { name: "Resume" }).click()
  await expect(page.locator(".viewer")).toContainText("Trace execution")
  for (let i = 0; i < 6; i++) await page.clock.runFor(5400)
  await expect(page.locator(".viewer")).toContainText("Prioritize repairs")
  await expect(page.getByRole("button", { name: "Play all six" })).toBeVisible()
})
