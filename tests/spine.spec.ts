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
  test("local trace markers remain visible in " + mode, async ({ page }) => {
    await page.goto("/?motion=" + mode)
    await expect(page.locator(".probe")).toBeVisible()
    await expect(page.locator("#section-case .chain svg")).toHaveCount(4)
    await expect(page.locator(".timeline span")).toHaveText([
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
    ])
    expect(
      await page
        .locator(".probe")
        .evaluate((el) => getComputedStyle(el, "::before").animationName),
    ).toBe("none")
  })
}
