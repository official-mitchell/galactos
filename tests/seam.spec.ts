import { expect, test } from "@playwright/test"

test("contact and footer meet without a gap", async ({ page }) => {
  await page.goto("/")
  const contact = await page.locator("#section-cta").boundingBox()
  expect((await page.locator("footer").boundingBox())!.y).toBeCloseTo(
    contact!.y + contact!.height,
  )
})
test("the byline takes a reader to the named practitioner", async ({
  page,
}) => {
  await page.goto("/?motion=final")
  await page.locator(".credit a").click()
  await expect(page.locator("#section-practitioner h2")).toBeInViewport()
})
