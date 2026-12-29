/* 2026-11-05: Hero at 390px stays in one column, with a readable headline and a vertical diagram rail. */
import { expect, test } from "@playwright/test"

test.use({ viewport: { width: 390, height: 844 } })

test("hero copy and diagram stay readable at 390", async ({ page }) => {
  await page.goto("/?motion=final")
  await page.waitForFunction(
    () => document.documentElement.dataset.galactosReady === "true",
  )
  const hero = page.locator("#section-hero")
  const overflow = await hero.evaluate((el) => el.scrollWidth - el.clientWidth)
  expect(overflow).toBeLessThanOrEqual(1)

  const headline = hero.locator("h1")
  const size = await headline.evaluate((el) =>
    parseFloat(getComputedStyle(el).fontSize),
  )
  expect(size).toBeGreaterThanOrEqual(40)
  expect(size).toBeLessThanOrEqual(46)
  await expect(headline).toBeVisible()

  const cards = hero.locator(".ribbon strong")
  await expect(cards).toHaveCount(5)
  const columns = await hero
    .locator(".ribbon")
    .evaluate(
      (el) => getComputedStyle(el).gridTemplateColumns.split(" ").length,
    )
  expect(columns).toBe(1)
  for (const card of await cards.all()) {
    const clipped = await card.evaluate((el) => el.scrollWidth - el.clientWidth)
    expect(clipped).toBeLessThanOrEqual(1)
  }
  await expect(hero.locator(".ribbon li:last-child strong")).toHaveText(
    "Billing Record",
  )
  await expect(hero.locator(".billing-outcome")).toHaveText("Payment Remains")
  await expect(hero.locator(".wire")).toHaveCount(3)
  await expect(hero.locator(".consequence")).toContainText(
    "Your agents promised it would work, it didn’t.",
  )
})
