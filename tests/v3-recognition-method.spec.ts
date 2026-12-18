/* 2026-12-18: The Method evidence routes are long enough to join each step to its divergence.
   2026-12-17: Verify the Recognition faces and the static Method evidence panel. */
import { expect, test } from '@playwright/test'
import { homeCopy } from '../src/content/copy'

const first = homeCopy.recognition.signals[0]
const recognition = '#section-recognition'
const method = '#section-method'

test.beforeEach(async ({ page }) => {
  await page.route('**/*plausible.io/**', (route) =>
    route.fulfill({ contentType: 'application/javascript', body: '' }),
  )
})

test('Recognition has six stable, ordered cells with summaries at rest', async ({ page }) => {
  await page.goto('/?motion=final&shot=1#section-recognition')
  const section = page.locator(recognition)
  await expect(section.getByText('Any one of these is reason to check.')).toHaveCount(0)
  await expect(section.getByText('Example', { exact: true })).toHaveCount(0)
  await expect(section.getByRole('heading', { level: 3 })).toHaveText(homeCopy.recognition.signals.map(({ title }) => title))
  await expect(section.getByText(first.body, { exact: true })).toBeVisible()
  await expect(section.getByText(first.example, { exact: true })).toBeHidden()
  await page.evaluate(() => document.fonts.ready)
  const noDiagramOverflow = await section.locator('.recog-diagram-slot').evaluateAll((slots) =>
    slots.every((slot) => {
      const bounds = slot.getBoundingClientRect()
      return [...slot.querySelectorAll('svg, .recog-box, .recog-doc, .recog-missing, .recog-legend')].every((part) => {
        const box = part.getBoundingClientRect()
        return box.left >= bounds.left - 1 && box.right <= bounds.right + 1
      })
    }),
  )
  expect(noDiagramOverflow).toBe(true)
  if (page.viewportSize()?.width === 1440) {
    const sizes = await section.getByRole('listitem').evaluateAll((cells) =>
      cells.map((cell) => [cell.getBoundingClientRect().width, cell.getBoundingClientRect().height]),
    )
    expect(sizes.every(([width, height]) => Math.abs(width - sizes[0][0]) < 1 && height === sizes[0][1])).toBe(true)
  }
})

test('Recognition flips on hover and keyboard focus without resizing', async ({ page }) => {
  await page.goto('/?shot=1#section-recognition')
  const section = page.locator(recognition)
  const toggle = section.getByRole('button', { name: first.title })
  const example = section.getByText(first.example, { exact: true })
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await page.evaluate(() => document.fonts.ready)
  const before = await toggle.boundingBox()
  await toggle.hover()
  await expect(toggle).toHaveAttribute('aria-expanded', 'true')
  await expect(example).toBeVisible()
  expect((await toggle.boundingBox())?.height).toBe(before?.height)
  await section.getByRole('heading', { level: 2 }).hover()
  await expect(section.locator('.recog-back').first()).toHaveAttribute('aria-hidden', 'true')
  await toggle.focus()
  await expect(example).toBeVisible()
  await expect(toggle).toHaveAccessibleDescription(first.example)
  await page.keyboard.press('Escape')
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await expect(toggle).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(example).toBeVisible()
  await page.keyboard.press('Tab')
  await expect(toggle).toHaveAttribute('aria-expanded', 'false')
  await expect(section.getByRole('button', { name: homeCopy.recognition.signals[1].title })).toBeFocused()
})

test.describe('Recognition on touch with reduced motion', () => {
  test.use({ hasTouch: true, reducedMotion: 'reduce' })

  test('tapping swaps faces immediately and a second tap brings back the summary', async ({ page }) => {
    await page.goto('/?shot=1#section-recognition')
    const section = page.locator(recognition)
    const toggle = section.getByRole('button', { name: first.title })
    const example = section.getByText(first.example, { exact: true })
    await toggle.tap()
    await expect(example).toBeVisible()
    expect(await section.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBe(0)
    await toggle.tap()
    await expect(example).toBeHidden()
    await expect(section.getByText(first.body, { exact: true })).toBeVisible()
  })
})

test.describe('Recognition without JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('summaries and examples remain readable', async ({ page }) => {
    await page.goto('/?shot=1#section-recognition')
    const section = page.locator(recognition)
    await expect(section.getByText(first.body, { exact: true })).toBeVisible()
    await expect(section.getByText(first.example, { exact: true })).toBeVisible()
    await expect(section.getByRole('button')).toHaveCount(0)
  })
})

test('Method shows the static reading, pending marks, and their source evidence', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/?shot=1#section-method')
  const section = page.locator(method)
  await expect(section.getByRole('heading', { name: 'Follow the outcome.' })).toBeVisible()
  await expect(section.getByRole('listitem')).toHaveCount(6)
  await expect(section.getByRole('button')).toHaveCount(0)
  await expect(section.locator('.evidence-footnote, .method-x')).toHaveCount(0)
  const pending = section.locator('[data-v3-status="waiting"]')
  await expect(pending).toHaveCount(2)
  await expect(pending.nth(0).locator('svg')).toBeVisible()
  await expect(pending.nth(1).locator('svg')).toBeVisible()
  for (const trace of ['refund', 'subscription']) {
    const marker = section.locator(`[data-method-trace="${trace}"]`)
    await expect(marker).toHaveCount(2)
    await expect(marker.nth(0)).toBeVisible()
    await expect(marker.nth(1)).toBeVisible()
  }
  for (const trace of ['subscription', 'refund']) {
    const route = section.locator(`[data-method-route="${trace}"]`)
    const length = await route.evaluate((path) => {
      const drawn = path.getAttribute('d') ?? ''
      if (!drawn.trim()) return 0
      return (path as SVGPathElement).getTotalLength()
    })
    expect(length).toBeGreaterThan(80)
  }
  await expect(section.getByText('Still active.', { exact: true })).toHaveAccessibleDescription(/Cancellation job accepted/)
  await expect(section.getByText('Pending settlement.', { exact: true })).toHaveAccessibleDescription(/API returned 200/)
  expect(await section.evaluate((node) => node.getAnimations({ subtree: true }).length)).toBe(0)
})
