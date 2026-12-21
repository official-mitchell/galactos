import { expect, test } from "@playwright/test"

test("diagnosis keeps three independent next steps", async ({ page }) => {
  await page.goto("/")
  const scope = page.locator("#section-engagement")
  await expect(scope.locator(".trio h4")).toHaveText([
    "Conclude",
    "Repair in-house",
    "Optional Fix-It Sprint",
  ])
  await expect(scope.locator(".blue")).toContainText("No production changes")
  await expect(scope.locator(".trio")).toContainText("Separately authorize")
})
test("verification compares one chain against two different standards", async ({
  page,
}) => {
  await page.goto("/")
  const section = page.locator("#section-verification")
  await expect(section.locator(".chain svg")).toHaveCount(4)
  await expect(section.locator(".pair h3")).toHaveText([
    "Reported completion",
    "Independent outcome check",
  ])
  await expect(section.locator(".blue")).toContainText("missing evidence open")
})
test("each decision has its own line illustration", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator("#section-engagement .trio svg")).toHaveCount(3)
  await expect(page.locator("#section-engagement .chain svg")).toHaveCount(3)
})
test("the trace enters once with staggered icons", async ({ page }) => {
  await page.goto("/")
  const section = page.locator("#section-case")
  await section.scrollIntoViewIfNeeded()
  await expect(section).toHaveClass(/entered/)
  const icons = section.locator(".chain svg")
  await expect(icons.first()).toHaveCSS("animation-name", "scan")
  await expect(icons.last()).toHaveCSS("animation-delay", "0.66s")
  await page.locator("h1").scrollIntoViewIfNeeded()
  await expect(section).toHaveClass(/entered/)
})
test("system reduced motion keeps all diagram icons static", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("/")
  await page.locator("#section-case").scrollIntoViewIfNeeded()
  expect(
    await page
      .locator(".edition svg")
      .evaluateAll((nodes) =>
        nodes.every((el) => getComputedStyle(el).animationName === "none"),
      ),
  ).toBe(true)
})
test("self check prints a standalone five-case worksheet", async ({ page }) => {
  await page.goto("/")
  await page.getByRole("button", { name: "Open the worksheet" }).click()
  await expect(page.locator(".worksheet .rule")).toHaveCount(5)
  const record = page.getByLabel("Case 1 · Record checked and actual state")
  await record.fill("Billing active")
  await page.getByRole("button", { name: "Close the worksheet" }).click()
  await expect(page.locator(".worksheet")).toBeHidden()
  await page.emulateMedia({ media: "print" })
  await expect(page.locator(".worksheet")).toBeVisible()
  await expect(record).toHaveValue("Billing active")
  await expect(page.locator("header")).toBeHidden()
  await expect(page.locator("#section-hero")).toBeHidden()
})
