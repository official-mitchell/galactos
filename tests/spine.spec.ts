import { expect, test } from "@playwright/test"

test("the case trace leads into the handoff before recognition", async ({
  page,
}) => {
  await page.goto("/")
  await expect(
    page.locator(
      "#section-case + #section-deliverables + #section-recognition",
    ),
  ).toBeVisible()
})
for (const mode of ["final", "reduced"]) {
  test("local evidence is readable in " + mode, async ({ page }) => {
    await page.goto("/?motion=" + mode)
    await expect(page.locator(".ribbon .etching")).toHaveCount(5)
    await expect(page.locator(".systems .tick")).toHaveCount(5)
    await expect(page.locator(".time-control")).toHaveCount(0)
    await expect(page.locator(".verdict")).toHaveCSS("opacity", "1")
  })
}
