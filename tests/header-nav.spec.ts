/* 2026-12-17: Cover tablet overflow, compact keyboard/touch navigation, and desktop preservation.
   2026-12-10: the mobile CTA height check polls. React replaces the prerendered header, and one read can land in that gap.
   2026-11-04: MAX-1013. Anchor crawl plus a keyboard path through the header and mobile menu. */
import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    const events: { name: string; props?: { target?: string } }[] = []
    ;(window as unknown as { __navEvents: typeof events }).__navEvents = events
    window.plausible = ((name: string, opts?: { props?: { target?: string } }) => {
      events.push({ name, props: opts?.props })
    }) as typeof window.plausible
  })
  await page.goto('/?shot=1&motion=final')
  await expect(page.locator('html[data-galactos-ready]')).toBeAttached()
})

test('every hash href and scroll target resolves to an id', async ({ page }) => {
  const ids = await page.locator('a[href^="#"], [data-scroll-target]').evaluateAll((nodes) => {
    const found = new Set<string>()
    for (const node of nodes) {
      const href = node.getAttribute('href')
      if (href && href.startsWith('#') && href.length > 1) found.add(href.slice(1))
      const target = node.getAttribute('data-scroll-target')
      if (target) found.add(target)
    }
    return [...found]
  })
  expect(ids.length).toBeGreaterThan(0)
  for (const id of ids) {
    await expect(page.locator(`[id="${id}"]`), `#${id}`).toHaveCount(1)
  }
})

test('desktop keyboard path reaches the workflow CTA and records nav_click', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== '1440x900-light', 'Desktop header path')
  await page.evaluate(() => {
    const clicks: { name: string; target: string }[] = []
    ;(window as unknown as { __navClicks: typeof clicks }).__navClicks = clicks
    window.addEventListener('galactos:analytics', (event) => {
      const detail = (event as CustomEvent<{ name: string; target: string }>).detail
      if (detail.name === 'nav_click') clicks.push(detail)
    })
  })
  const diagnostic = page.locator('header nav').getByRole('link', { name: 'The Diagnostic', exact: true })
  await diagnostic.focus()
  await expect(diagnostic).toBeFocused()
  await page.keyboard.press('Enter')
  await expect.poll(async () =>
    page.evaluate(() => (window as unknown as { __navClicks: { name: string; target: string }[] }).__navClicks),
  ).toEqual([{ name: 'nav_click', target: 'section-engagement' }])
  await expect(page.locator('#section-engagement')).toBeInViewport()

  const header = page.locator('.page-frame > header')
  const mode = header.getByRole('button', { name: 'Switch to dark mode' })
  const cta = header.getByRole('link', { name: 'Describe your workflow' })
  const modeBox = await mode.boundingBox()
  const ctaBox = await cta.boundingBox()
  expect(modeBox && ctaBox && modeBox.x < ctaBox.x).toBe(true)
  await expect(header.getByRole('button', { name: /motion/i })).toHaveCount(0)
})

test('mobile menu traps focus, Escape closes, and the CTA stays visible', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== '390x844-light', 'Mobile menu path')
  const header = page.locator('.page-frame > header')
  await expect(header.getByRole('link', { name: 'Describe your workflow' })).toHaveCount(0)

  await header.getByRole('button', { name: 'Open menu' }).focus()
  await page.keyboard.press('Enter')
  const menu = page.locator('#site-menu')
  await expect(menu).toBeVisible()
  await expect(menu.getByRole('link', { name: 'How It Works' })).toBeFocused()

  const linkBox = await menu.getByRole('link', { name: 'How It Works' }).boundingBox()
  expect(linkBox && linkBox.height).toBeGreaterThanOrEqual(44)

  await page.keyboard.press('Tab')
  await expect(menu.getByRole('link', { name: 'Sample Handoff' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(menu.getByRole('link', { name: 'The Diagnostic' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(menu.getByRole('link', { name: 'Describe your workflow' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(header.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  await expect(menu.getByRole('link', { name: 'Describe your workflow' })).toBeFocused()
  await page.keyboard.press('Shift+Tab')
  await expect(menu.getByRole('link', { name: 'The Diagnostic' })).toBeFocused()

  await page.keyboard.press('Escape')
  await expect(menu).toHaveCount(0)
  await expect(header.getByRole('button', { name: 'Open menu' })).toBeFocused()

  await header.getByRole('link', { name: 'Skip to content' }).focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#content')).toBeInViewport()
})

test('header border appears after scroll', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== '1440x900-light', 'Scroll border')
  const header = page.locator('.page-frame > header')
  const before = await header.evaluate((el) => getComputedStyle(el).borderBottomColor)
  await page.evaluate(() => window.scrollTo(0, 200))
  await expect.poll(async () => header.evaluate((el) => getComputedStyle(el).borderBottomColor)).not.toBe(before)
})

test('header and document fit from phone through desktop', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== '390x844-light', 'Widths are set inside the test')
  const header = page.locator('.page-frame > header')
  for (const width of [390, 768, 820, 1023, 1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    const cta = header.getByRole('link', { name: 'Describe your workflow' })
    if (width < 1024) await expect(cta).toHaveCount(0)
    else {
      await expect(cta).toBeVisible()
      const box = (await cta.boundingBox())!
      expect(box.x + box.width).toBeLessThanOrEqual(width)
    }
    expect(await header.evaluate((el) => el.scrollWidth)).toBe(width)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width)
  }
})

test('tablet menu supports keyboard navigation and closes across the desktop breakpoint', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== '390x844-light', 'Width is set inside the test')
  await page.setViewportSize({ width: 768, height: 1024 })
  const toggle = page.getByRole('button', { name: 'Open menu' })
  const menu = page.locator('#site-menu')
  await toggle.press('Enter')
  await expect(menu.getByRole('link', { name: 'How It Works' })).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(menu.getByRole('link', { name: 'Sample Handoff' })).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(toggle).toBeFocused()
  await expect(menu).toHaveCount(0)
  await toggle.press('Enter')
  await page.setViewportSize({ width: 1280, height: 720 })
  await expect(menu).toHaveCount(0)
  await expect(page.getByRole('navigation', { name: 'Site navigation' })).toBeVisible()
  await page.setViewportSize({ width: 768, height: 1024 })
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
})

test.describe('tablet touch', () => {
  test.use({ hasTouch: true })

  test('tap opens a reachable menu and follows its link', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== '390x844-light', 'Width is set inside the test')
    await page.setViewportSize({ width: 768, height: 1024 })
    await page.getByRole('button', { name: 'Open menu' }).tap()
    const menu = page.locator('#site-menu')
    await expect(menu.getByRole('link')).toHaveText(['How It Works', 'Sample Handoff', 'The Diagnostic', 'Describe Your Workflow'])
    await menu.getByRole('link', { name: 'The Diagnostic' }).tap()
    await expect(menu).toHaveCount(0)
    await expect(page.locator('#section-engagement')).toBeInViewport()
  })
})
