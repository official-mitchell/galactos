import { expect, test } from "@playwright/test"
test("the refund is pending, cancellation overdue and cause uncertain", async ({
  page,
}) => {
  await page.goto("/?motion=final")
  await expect(page.locator(".checks .pending")).toContainText("Refund Pending")
  await expect(page.locator(".checks .failed")).toHaveCount(2)
  await expect(page.locator(".inquiry")).toContainText("Possible Cause")
  await expect(page.locator(".axis")).toContainText("57 minutes")
})
test("each case pairs a five-stage trace with three record reads", async ({
  page,
}) => {
  await page.goto("/?motion=reduced")
  for (const [i, term] of [
    "Cancellation missed",
    "booking link never arrived",
    "paid customer got a reminder",
  ].entries()) {
    await page.locator(".selectors button").nth(i).click()
    await expect(page.locator(".systems b")).toHaveText([
      "Model",
      "Retrieval",
      "API",
      "Queue",
      "System of Record",
    ])
    await expect(page.locator(".checks>div")).toHaveCount(3)
    await expect(page.locator(".verdict")).toContainText(term)
  }
})
test("manual selection stops rotation until resumed and keeps keyboard focus", async ({
  page,
}) => {
  await page.goto("/")
  const button = page.locator(".selectors button").nth(1)
  await button.press("Enter")
  await expect(button).toBeFocused()
  await expect(button).toHaveAttribute("aria-pressed", "true")
  await expect(
    page.locator('.instrument button[aria-label="Resume animation"]'),
  ).toBeVisible()
  await expect(page.locator(".instrument")).toHaveAttribute("data-beat", "11")
})
