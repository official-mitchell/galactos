/* 2026-12-18: Verify sticky-header anchor landings and three rendered text contrast pairs. */
import { expect, test, type Locator, type Page } from '@playwright/test'

async function expectLanding(page: Page, link: Locator) {
  const href = await link.getAttribute('href')
  expect(href).toMatch(/^#section-/)
  await link.evaluate((node: HTMLElement) => node.focus({ preventScroll: true }))
  await page.keyboard.press('Enter')
  const landing = await page.evaluate(async (target) => {
    let unchanged = 0
    let previous = scrollY
    while (unchanged < 10) {
      await new Promise(requestAnimationFrame)
      unchanged = scrollY === previous ? unchanged + 1 : 0
      previous = scrollY
    }
    const header = document.querySelector('.page-frame > header')!.getBoundingClientRect()
    const heading = document.querySelector(`${target} h2`)!.getBoundingClientRect()
    return { top: heading.top, bottom: heading.bottom, header: header.bottom, viewport: innerHeight }
  }, href)
  expect(landing.top, `${href} above sticky header`).toBeGreaterThanOrEqual(landing.header)
  expect(landing.bottom, `${href} below viewport`).toBeLessThanOrEqual(landing.viewport)
}

for (const reducedMotion of ['no-preference', 'reduce'] as const) {
  test(`hero and header anchors clear sticky navigation (${reducedMotion})`, async ({ page }) => {
    test.setTimeout(60_000)
    await page.emulateMedia({ reducedMotion })
    await page.goto('/')
    await page.locator('html[data-galactos-ready]').waitFor()
    await page.evaluate(() => document.fonts.ready)
    const header = page.locator('.page-frame > header')
    const hero = page.locator('#section-hero')
    await expectLanding(page, hero.getByRole('link', { name: 'See what your team receives' }))
    await expectLanding(page, hero.getByRole('link', { name: 'Describe your workflow' }))
    const menu = header.getByRole('button', { name: 'Open menu' })
    if (!(await menu.isVisible())) {
      await expectLanding(page, header.getByRole('link', { name: 'Describe your workflow' }))
    }
    for (const name of ['How it works', 'The Diagnostic', 'The Practitioner']) {
      const toggle = header.getByRole('button', { name: 'Open menu' })
      if (await toggle.isVisible()) await toggle.press('Enter')
      await expectLanding(page, header.getByRole('link', { name, exact: true }))
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(page.viewportSize()!.width)
  })
}

test('brand, case label and practitioner note meet AA text contrast', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/?motion=final')
  await page.locator('html[data-galactos-ready]').waitFor()
  for (const selector of ['.brand-lockup', '.receipt > p', '#section-artifacts p:last-of-type']) {
    const node = page.locator(selector)
    await expect(node).toBeVisible()
    const ratio = await node.evaluate((el) => {
      const canvas = document.createElement('canvas')
      canvas.width = canvas.height = 1
      const ctx = canvas.getContext('2d', { colorSpace: 'srgb' })!
      const colors: string[] = []
      for (let ancestor: Element | null = el; ancestor; ancestor = ancestor.parentElement) {
        colors.unshift(getComputedStyle(ancestor).backgroundColor)
      }
      for (const color of colors) {
        ctx.fillStyle = color
        ctx.fillRect(0, 0, 1, 1)
      }
      const luminance = () => {
        const channels = [...ctx.getImageData(0, 0, 1, 1).data].slice(0, 3).map((value) => {
          const v = value / 255
          return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
        })
        return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
      }
      const background = luminance()
      ctx.fillStyle = getComputedStyle(el).color
      ctx.fillRect(0, 0, 1, 1)
      const foreground = luminance()
      return (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05)
    })
    test.info().annotations.push({ type: 'contrast', description: `${selector}: ${ratio.toFixed(2)}:1` })
    expect(ratio, selector).toBeGreaterThanOrEqual(4.5)
  }
})
