import { test, expect } from "@playwright/test"
test("the two scopes, seven deliverables and three choices are visible", async ({
  page,
}) => {
  await page.goto("/")
  await expect(page.locator(".offers article")).toHaveCount(2)
  await expect(page.locator(".offer-items svg")).toHaveCount(7)
  await expect(page.locator(".boundary").first()).toContainText(
    "No production writes",
  )
  await expect(page.locator(".boundary").last()).toContainText(
    "review and merge",
  )
  await expect(page.locator(".decision")).toContainText(
    "Keep the files and stop, assign a repair internally, or commission a sprint",
  )
  await expect(page.locator(".file-line")).toHaveCount(6)
})
test("independent verification emphasizes verified completion and unknown outcomes", async ({
  page,
}) => {
  await page.goto("/?motion=final")
  await expect(page.locator(".track .reached")).toHaveCount(4)
  await expect(page.locator(".crosscheck")).toContainText("Incomplete")
  await expect(page.locator(".outcomes strong")).toHaveText([
    "Verified Completion",
    "Unknown",
  ])
  await expect(page.locator(".terminal")).toHaveCount(1)
})
