import { expect, test } from "@playwright/test"

test("three conceptual pairs include a protection for each example", async ({
  page,
}) => {
  await page.goto("/method?motion=final")
  await expect(page.locator(".failure-pair")).toHaveCount(3)
  await expect(page.locator(".failure-pair .kicker")).toHaveText([
    "Definition",
    "Authority",
    "Judgment",
    "Execution",
    "Follow-Through",
    "Change and Visibility",
  ])
  await expect(page.locator(".failure-pair p svg")).toHaveCount(6)
  await expect(page.locator("#domains")).toContainText("Mail Server")
  await expect(page.locator("#domains")).toContainText("Effective at Purchase")
})
