import { expect, test } from "@playwright/test"
test("the refund is pending, cancellation overdue and cause uncertain", async ({
  page,
}) => {
  await page.goto("/?motion=final")
  await expect(page.locator(".checks .pending")).toContainText("Refund Pending")
  await expect(page.locator(".checks .failed")).toHaveCount(2)
  await expect(page.locator(".inquiry")).toContainText("Possible Cause")
  await expect(page.locator(".evidence-records dd")).toHaveText([
    "Billing schedule",
    "Payment ledger",
  ])
  await expect(page.locator(".evidence-owner")).toContainText("workflow owner")
  await expect(page.locator(".case-body h3")).toHaveText([
    "Request",
    "The Question",
    "Verified Completion",
    "The Workflow",
    "Post-Mortem Analysis",
  ])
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
test("selecting a case restarts it and the same case replays after the hold", async ({
  page,
}) => {
  test.setTimeout(60000)
  await page.clock.install()
  await page.goto("/")
  const instrument = page.locator(".instrument")
  const button = instrument.getByRole("button", { name: "Lead Follow-Up" })
  await button.scrollIntoViewIfNeeded()
  await expect(instrument.locator(".case-playback button")).toBeVisible()
  await page.clock.pauseAt(
    new Date(await page.evaluate(() => Date.now() + 1500)),
  )
  await button.press("Enter")
  await expect(button).toBeFocused()
  await expect(button).toHaveAttribute("aria-pressed", "true")
  await expect(instrument).toHaveAttribute("data-beat", "0")
  await expect(instrument.locator(".machine").first()).toBeHidden()
  const delays = [
    850, 1100, 950, 1100, 1150, 1150, 1150, 1150, 1200, 1250, 1350,
  ]
  for (const [i, delay] of delays.entries()) {
    await page.clock.fastForward(delay + 10)
    await expect(instrument).toHaveAttribute("data-beat", String(i + 1))
  }
  await page.clock.fastForward(14500)
  await expect(instrument).toHaveAttribute("data-beat", "11")
  await page.clock.fastForward(700)
  await expect(instrument).toHaveAttribute("data-beat", "0")
  await expect(button).toHaveAttribute("aria-pressed", "true")
})
