import { expect, test } from "@playwright/test"

test.use({ viewport: { width: 1440, height: 900 } })
test("opening stays centered above the five illustrated moments", async ({
  page,
}) => {
  await page.goto("/?motion=final")
  for (const width of [1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 })
    const title = (await page.locator("h1").boundingBox())!
    const rail = (await page.locator(".ribbon").boundingBox())!
    expect(rail.x + rail.width / 2).toBeCloseTo(width / 2, 0)
    expect(title.y + title.height).toBeLessThan(rail.y)
    const moments = await page
      .locator(".ribbon li")
      .evaluateAll((nodes) => nodes.map((x) => x.getBoundingClientRect().left))
    expect(new Set(moments).size).toBe(5)
  }
})
test("request leads to a local closure, then a billing read", async ({
  page,
}) => {
  await page.goto("/")
  const story = page.locator(".story")
  await expect(story).toHaveAttribute("data-ready", "true")
  await expect(story).not.toContainText("Ticket Closed")
  await expect(story).toContainText("Ticket Closed", { timeout: 7000 })
  await expect(story).not.toContainText("Next Charge Still Scheduled")
  await expect(story).toContainText("Next Charge Still Scheduled")
  await expect(story.locator(".consequence")).toHaveCSS("opacity", "1")
})
test("reduced motion makes the completed illustration immediately available", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  await expect(page.locator(".story .arrived")).toHaveCount(5)
  await expect(page.locator(".story")).toContainText("Ticket Closed")
  await expect(page.locator(".story")).toContainText(
    "Next Charge Still Scheduled",
  )
})
test.describe("prerender", () => {
  test.use({ javaScriptEnabled: false })
  test("the request and final risk are in static HTML", async ({ page }) => {
    await page.goto("/")
    await expect(page.locator(".story")).toContainText("Please cancel")
    await expect(page.locator(".consequence")).toHaveCSS("opacity", "1")
    await expect(page.locator(".secondary")).toHaveAttribute(
      "href",
      "/method#section-artifacts",
    )
  })
})
