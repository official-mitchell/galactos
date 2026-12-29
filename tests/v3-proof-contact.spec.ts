import { expect, test } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})
test("the examples contain no intake fields and the worksheet is gone", async ({
  page,
}) => {
  await expect(page.locator(".example-note option")).toHaveCount(5)
  await page.selectOption("#example", "3")
  await expect(page.locator(".example-note blockquote")).toContainText(
    "offboarding",
  )
  await expect(page.locator("#section-proof,textarea,input")).toHaveCount(0)
})
test("contact discloses the five fields only after an explicit choice", async ({
  page,
}) => {
  const section = page.locator("#section-cta")
  await expect(section.getByRole("textbox")).toHaveCount(0)
  const trigger = section.getByRole("button", {
    name: "Describe your workflow",
  })
  await trigger.click()
  await expect(section.getByRole("textbox")).toHaveCount(5)
  await expect(page.locator("#f-name")).toBeFocused()
  await section.locator("form button[type=button]").click()
  await expect(trigger).toBeFocused()
})
test("invalid email cannot send and email fallback remains available", async ({
  page,
}) => {
  const section = page.locator("#section-cta")
  await section.getByRole("button", { name: "Describe your workflow" }).click()
  await section.getByRole("button", { name: "Send" }).click()
  await expect(section).toContainText("valid email")
  await expect(
    page.locator('footer a[href="mailto:hello@galactos.io"]'),
  ).toBeVisible()
})
test("referral provides copyable text when clipboard is denied", async ({
  page,
}) => {
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  )
  await page.getByText("Introduce a Team").click()
  await page.getByRole("button", { name: "Copy Introduction" }).click()
  await expect(page.locator(".referral [role=status]")).toContainText(
    "/method#section-artifacts",
  )
})

test("opening a method inquiry survives refresh and cancel returns focus", async ({
  page,
}) => {
  await page.goto("/method#section-cta")
  const first = page.locator("#f-name")
  await expect(first).toBeFocused()
  await page.reload()
  await expect(first).toBeFocused()
  await page.getByRole("button", { name: "Cancel" }).click()
  await expect(page.locator(".form-trigger")).toBeFocused()
  await expect(page.locator("#inquiry")).toHaveCount(0)
})
