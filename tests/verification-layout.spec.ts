import { expect, test } from "@playwright/test"

test("comparison panels stay separate at phone, tablet and desktop widths", async ({
  page,
}) => {
  await page.goto("/?motion=final")
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    const panels = page.locator("#section-verification .pair>div")
    const first = await panels.first().boundingBox()
    const second = await panels.last().boundingBox()
    expect(
      first!.x + first!.width <= second!.x ||
        first!.y + first!.height <= second!.y,
    ).toBe(true)
    expect(second!.x + second!.width).toBeLessThanOrEqual(width)
  }
})
