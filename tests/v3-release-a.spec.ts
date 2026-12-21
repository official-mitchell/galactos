import { expect, test } from "@playwright/test"

test("practitioner disclosure precedes contact", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator("#section-artifacts + #section-cta")).toBeVisible()
  await expect(page.locator("#section-artifacts")).toContainText(
    "Mitchell Opatowsky",
  )
})
test("all six file previews link to real handoff files", async ({ page }) => {
  await page.goto("/")
  const files = page.locator("button.file-row")
  await expect(files).toHaveCount(6)
  for (const row of await files.all()) {
    await row.click()
    await expect(row).toHaveAttribute("aria-pressed", "true")
    const link = page.locator(".sample a")
    await expect(link).toHaveAttribute(
      "href",
      /^\/handoff\/cancel-and-refund\//,
    )
    const result = await page.request.get((await link.getAttribute("href"))!)
    expect(result.ok()).toBe(true)
    expect(await result.text()).not.toContain('id="root"')
  }
})
test("hero actions route to conversation and sample outputs", async ({
  page,
}) => {
  await page.goto("/")
  const actions = page.locator(".opening .action")
  await expect(actions.first()).toHaveAttribute("href", "#section-cta")
  await expect(actions.last()).toHaveAttribute("href", "#section-deliverables")
})
