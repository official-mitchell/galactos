import { expect, test } from "@playwright/test"
test("the refund is pending, cancellation overdue and cause uncertain", async ({
  page,
}) => {
  await page.goto("/?motion=final")
  await expect(page.locator(".checks .pending")).toContainText("Refund Pending")
  await expect(page.locator(".checks .failed")).toHaveCount(2)
  await expect(page.locator(".checks p")).toHaveCount(0)
  await expect(page.locator(".case-consequence svg")).toBeVisible()
  await expect(page.locator(".inquiry")).toContainText("Possible Cause")
  await expect(
    page.locator(".evidence-records dd > span:last-child"),
  ).toHaveText(["Billing Schedule", "Payment Ledger"])
  await expect(page.locator(".evidence-branches > div").last()).toContainText(
    "workflow owner",
  )
  await expect(page.locator(".case-body h3")).toHaveText([
    "Cancel my subscription and refund my last payment.",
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
test("case records reveal one at a time and the next case starts after the hold", async ({
  page,
}) => {
  test.setTimeout(90000)
  await page.clock.install()
  await page.goto("/")
  const instrument = page.locator(".instrument")
  const button = instrument.getByRole("button", { name: "Lead Follow-Up" })
  await button.scrollIntoViewIfNeeded()
  await expect(instrument).toHaveAttribute("tabindex", "0")
  await page.clock.pauseAt(
    new Date(await page.evaluate(() => Date.now() + 1500)),
  )
  await button.press("Enter")
  await expect(button).toBeFocused()
  await expect(button).toHaveAttribute("aria-pressed", "true")
  await expect(instrument).toHaveAttribute("data-beat", "0")
  const request = instrument.locator(".obligation")
  const question = instrument.locator(".case-question")
  const checks = instrument.locator(".checks")
  await expect(request).toBeHidden()
  await expect(instrument.locator(".machine").first()).toBeHidden()
  await expect(
    instrument.getByRole("button", { name: /pause animation/i }),
  ).toHaveCount(0)
  await instrument.locator(".switcher").click({ position: { x: 5, y: 5 } })
  await expect(instrument).toHaveAttribute("data-paused", "true")
  await page.clock.fastForward(1500)
  await expect(instrument).toHaveAttribute("data-beat", "0")
  await instrument.locator(".switcher").click({ position: { x: 5, y: 5 } })
  await expect(instrument).toHaveAttribute("data-paused", "false")
  await button.focus()
  const delays = [
    850, 1100, 950, 950, 950, 1100, 1150, 1150, 1150, 1150, 1200, 1250, 1350,
  ]
  const columns = checks.locator(":scope > div")
  const workflow = instrument.locator(".systems")
  for (const [i, delay] of delays.entries()) {
    await page.clock.fastForward(delay + 10)
    const beat = i + 1
    await expect(instrument).toHaveAttribute("data-beat", String(beat))
    if (beat === 1) {
      await expect(request).toBeVisible()
      await expect(question).toBeHidden()
    }
    if (beat === 2) {
      await expect(question).toBeVisible()
      await expect(checks).toBeHidden()
    }
    if (beat >= 3 && beat <= 5) {
      await expect(checks).toBeVisible()
      await expect(columns.filter({ visible: true })).toHaveCount(beat - 2)
      await expect(workflow).toBeHidden()
    }
  }
  await page.clock.fastForward(14500)
  await expect(instrument).toHaveAttribute("data-beat", "13")
  await expect(button).toHaveAttribute("aria-pressed", "true")
  await page.clock.fastForward(700)
  await expect(instrument).toHaveAttribute("data-beat", "0")
  await expect(
    instrument.getByRole("button", { name: "Invoice Collection" }),
  ).toHaveAttribute("aria-pressed", "true")
  await expect(button).toBeFocused()
})
