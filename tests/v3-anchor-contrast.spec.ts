import { expect, test } from "@playwright/test"
for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test("anchors clear sticky navigation " + reducedMotion, async ({ page }) => {
    await page.emulateMedia({ reducedMotion })
    await page.goto("/")
    await page.locator(".intro .secondary").click()
    await expect(page).toHaveURL(/method.*#section-artifacts/)
    await expect(page.locator("#section-artifacts h2")).toBeInViewport()
    await expect
      .poll(async () =>
        page.evaluate(
          () =>
            document
              .querySelector("#section-artifacts h2")!
              .getBoundingClientRect().top -
            document.querySelector("header")!.getBoundingClientRect().bottom,
        ),
      )
      .toBeGreaterThanOrEqual(0)
    await page
      .locator('#section-artifacts a[href="/#section-deliverables"]')
      .click()
    await expect(page.locator("#section-deliverables h2")).toBeInViewport()
  })
}
test("brand, case label and practitioner note meet AA text contrast", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto("/?motion=final")
  await page.locator("html[data-galactos-ready]").waitFor()
  for (const selector of [
    "header .identity",
    ".story-caption",
    "#section-practitioner p.kicker",
  ]) {
    const node = page.locator(selector).first()
    await expect(node).toBeVisible()
    const ratio = await node.evaluate((el) => {
      const canvas = document.createElement("canvas")
      canvas.width = canvas.height = 1
      const ctx = canvas.getContext("2d", { colorSpace: "srgb" })!
      const colors: string[] = []
      for (
        let ancestor: Element | null = el;
        ancestor;
        ancestor = ancestor.parentElement
      ) {
        colors.unshift(getComputedStyle(ancestor).backgroundColor)
      }
      for (const color of colors) {
        ctx.fillStyle = color
        ctx.fillRect(0, 0, 1, 1)
      }
      const luminance = () => {
        const channels = [...ctx.getImageData(0, 0, 1, 1).data]
          .slice(0, 3)
          .map((value) => {
            const v = value / 255
            return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
          })
        return (
          0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
        )
      }
      const background = luminance()
      ctx.fillStyle = getComputedStyle(el).color
      ctx.fillRect(0, 0, 1, 1)
      const foreground = luminance()
      return (
        (Math.max(foreground, background) + 0.05) /
        (Math.min(foreground, background) + 0.05)
      )
    })
    test
      .info()
      .annotations.push({
        type: "contrast",
        description: `${selector}: ${ratio.toFixed(2)}:1`,
      })
    expect(ratio, selector).toBeGreaterThanOrEqual(4.5)
  }
})
