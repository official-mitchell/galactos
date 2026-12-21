import { expect, test } from "@playwright/test"

test.beforeEach(async ({ page }) => {
  await page.goto("/")
})
test("self-check needs no contact information", async ({ page }) => {
  const proof = page.locator("#section-proof")
  await expect(proof.locator(".chain>div")).toHaveCount(3)
  await expect(proof.locator("input")).toHaveCount(0)
  await expect(proof).toContainText("reliability rate")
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
    section.locator('a[href="mailto:hello@galactos.io"]'),
  ).toBeVisible()
})
test("referral provides copyable text when clipboard is denied", async ({
  page,
}) => {
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  )
  await page.getByRole("button", { name: "Copy a two-line intro" }).click()
  await expect(page.locator(".referral [role=status]")).toContainText(
    "https://galactos.io/#section-cta",
  )
})
