import { expect, test } from "@playwright/test"

test.use({ viewport: { width: 1440, height: 900 } })
test("desktop hero keeps the receipt beside the copy across breakpoints", async ({
  page,
}) => {
  await page.goto("/?motion=final")
  await page.evaluate(() => document.fonts.ready)
  for (const width of [1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    const heading = await page.locator("h1").boundingBox()
    const receipt = await page.locator(".receipt").boundingBox()
    expect(heading!.x + heading!.width).toBeLessThan(receipt!.x)
    await expect(page.locator(".receipt .discrepancy")).toBeInViewport()
    await expect(page.locator(".opening .action").first()).toBeInViewport()
  }
})
test("receipt animates from reported success to the billing check", async ({
  page,
}) => {
  await page.goto("/")
  const animation = await page
    .locator(".receipt .discrepancy")
    .evaluate((el) => getComputedStyle(el).animationName)
  expect(animation).toBe("resolve")
  await expect(page.locator(".receipt .discrepancy")).toHaveCSS("opacity", "1")
})
test("reduced motion exposes the final billing state immediately", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  await expect(page.locator(".receipt .discrepancy")).toHaveCSS(
    "animation-name",
    "none",
  )
  await expect(page.locator(".receipt .discrepancy")).toContainText(
    "Still active",
  )
})
test("late hydration preserves the original receipt", async ({ page }) => {
  let resume: () => void
  const gate = new Promise<void>((resolve) => (resume = resolve))
  await page.route("**/src/main.tsx*", async (route) => {
    await gate
    await route.continue()
  })
  await page.goto("/", { waitUntil: "commit" })
  const original = await page.locator(".receipt").elementHandle()
  resume()
  await page.waitForSelector("html[data-galactos-ready]")
  expect(
    await original!.evaluate((el) => el === document.querySelector(".receipt")),
  ).toBe(true)
})
test.describe("static receipt", () => {
  test.use({ javaScriptEnabled: false })
  test("reports both states with a working link", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator(".receipt strong")).toHaveText([
      "Done",
      "Still active",
    ])
    await expect(page.locator(".receipt a")).toHaveAttribute(
      "href",
      "#section-case",
    )
  })
})
