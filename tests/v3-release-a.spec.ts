import { test, expect } from "@playwright/test"
test("named practitioner precedes contact and hero has two direct paths", async ({
  page,
}) => {
  await page.goto("/")
  await expect(
    page.locator("#section-practitioner + #section-cta"),
  ).toBeVisible()
  await expect(page.locator("#section-practitioner")).toContainText(
    "Mitchell Opatowsky",
  )
  const actions = page.locator(".intro .action")
  await expect(actions.first()).toHaveAttribute("href", "#section-cta")
  await expect(actions.last()).toHaveAttribute(
    "href",
    "/method#section-artifacts",
  )
})
test("the four exhibits and two sprint additions have six real sources", async ({
  page,
}) => {
  await page.goto("/handoff/cancel-and-refund/")
  await expect(page.locator("#section-artifacts .exhibit")).toHaveCount(4)
  const links = page.locator("a[download]")
  await expect(links).toHaveCount(6)
  for (const link of await links.all()) {
    const path = (await link.getAttribute("href"))!
    expect(path).toMatch(/^\/handoff\/cancel-and-refund\//)
    const response = await page.request.get(path)
    expect(response.ok()).toBeTruthy()
    const data = await response.text()
    expect(data).toContain("C-184")
    expect(data).not.toContain('id="root"')
  }
})
