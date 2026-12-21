import { expect, test } from "@playwright/test"

test("the case link lands below the sticky bar", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  await page.locator(".receipt a").click()
  const header = await page.locator("header").boundingBox()
  expect(
    (await page.locator("#section-case h2").boundingBox())!.y,
  ).toBeGreaterThanOrEqual(header!.height)
})
test("billing probe connects the two verdicts", async ({ page }) => {
  await page.goto("/")
  const states = await page.locator(".receipt strong").all()
  const probe = await page.locator(".probe").boundingBox()
  expect(probe!.y).toBeGreaterThan((await states[0].boundingBox())!.y)
  expect(probe!.y + probe!.height).toBeLessThan(
    (await states[1].boundingBox())!.y,
  )
})
test("contact and footer meet without a gap", async ({ page }) => {
  await page.goto("/")
  const contact = await page.locator("#section-cta").boundingBox()
  expect((await page.locator("footer").boundingBox())!.y).toBeCloseTo(
    contact!.y + contact!.height,
  )
})
