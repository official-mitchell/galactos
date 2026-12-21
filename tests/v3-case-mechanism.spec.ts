import { expect, test } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.goto("/?motion=final")
})
test("a pending refund remains distinct from a missed cancellation", async ({
  page,
}) => {
  const checks = page.locator("#section-case .trio")
  await expect(checks.locator("h4")).toHaveText([
    "Refund pending",
    "Still active",
    "Ticket closed",
  ])
  await expect(checks.locator(".discrepancy")).toContainText("cutoff passed")
})
test("each case connects four reported steps to three records", async ({
  page,
}) => {
  const section = page.locator("#section-case")
  for (const [i, outcome] of [
    "Still active",
    "Link bounced",
    "Reminder sent",
  ].entries()) {
    await section.locator(".choices button").nth(i).click()
    await expect(section.locator(".chain>div")).toHaveCount(4)
    await expect(section.locator(".trio>div")).toHaveCount(3)
    await expect(section.locator(".discrepancy")).toContainText(outcome)
    await expect(section.locator("[aria-pressed=true]")).toHaveCount(1)
  }
})
test("keyboard replay retains the chosen scenario and returns to the trace", async ({
  page,
}) => {
  await page.getByRole("button", { name: "Lead follow-up" }).press("Enter")
  await page.getByRole("button", { name: "Replay the trace" }).press("Enter")
  await expect(page.locator("#section-case article")).toBeFocused()
  await expect(page.locator("#section-case h3").first()).toContainText("demo")
})
test("no automatic rotation changes a reader’s selected case", async ({
  page,
}) => {
  await page.clock.install()
  await page.getByRole("button", { name: "Invoice collection" }).click()
  await page.clock.fastForward("00:30")
  await expect(page.locator("#section-case .discrepancy")).toContainText(
    "Reminder sent",
  )
})
test("the scope diagram distinguishes support from the customer outcome", async ({
  page,
}) => {
  const chain = page.locator("#section-mechanism .chain")
  await expect(chain).toContainText("Ticket closed")
  await expect(chain).toContainText("Still subscribed")
})
