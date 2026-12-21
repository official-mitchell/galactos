import { expect, test } from "@playwright/test"

import { sections } from "../src/content/sections"
test("navigation and section sequence agree with the registry", async ({
  page,
}) => {
  await page.goto("/")
  expect(
    await page
      .locator("main > section")
      .evaluateAll((nodes) => nodes.map((el) => el.id)),
  ).toEqual(sections.map((s) => s.id))
  for (const s of sections)
    await expect(page.locator("#" + s.id)).toHaveAttribute(
      "data-reader-question",
      s.readerQuestion,
    )
})
test("the desktop header and exhibit share the editorial margins", async ({
  page,
}) => {
  await page.goto("/?motion=final")
  for (const width of [1280, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    const header = await page.locator(".header-bar").boundingBox()
    const hero = await page.locator(".opening").boundingBox()
    expect(header!.x).toBeCloseTo(hero!.x)
    expect(hero!.width).toBeLessThanOrEqual(1200)
  }
})
