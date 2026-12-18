/* 2026-12-17: MAX-1581 checks every live section after archiving the wider Approach.
   2026-12-17: Approach was intentionally wider than the shared 1200px container, so its
   left edge is not part of the shared-edge check. Side-line clearance still includes it.
   2026-12-16: MAX-1573. Section ids match sections.ts, header links stay put,
   editorial left edges agree, section gaps stay within --space-section + 48px,
   and the side line stays 16px from text from 1280 through 1440. */
import { expect, test, type Page } from '@playwright/test'
import { sections } from '../src/content/sections'

async function ready(page: Page) {
  await page.goto('/?motion=final&shot=1')
  await page.waitForFunction(() => document.documentElement.dataset.galactosReady === 'true')
  await page.locator('[data-spine]').waitFor({ state: 'attached' })
  await expect(page.locator('main > section .container-editorial')).toHaveCount(sections.length)
}

test('section ids, header links, and the hero seam match the hybrid order', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== '1440x900-light', 'One viewport is enough for ids.')
  await ready(page)

  const ids = await page.locator('main > section').evaluateAll((nodes) => nodes.map((node) => node.id))
  expect(ids).toEqual(sections.map((section) => section.id))

  const nav = await page.locator('header nav a').evaluateAll((nodes) =>
    nodes
      .map((node) => ({ label: node.textContent?.trim(), href: node.getAttribute('href') }))
      .filter((link) => link.label === 'Deliverables' || link.label === 'Method' || link.label === 'Engagement'),
  )
  expect(nav).toEqual([
    { label: 'Deliverables', href: '#section-deliverables' },
    { label: 'Method', href: '#section-method' },
    { label: 'Engagement', href: '#section-engagement' },
  ])

  const seam = await page.evaluate(() => ({
    end: document.querySelector('[data-seam-end="hero-s2"]')?.closest('section')?.id ?? null,
    start: document.querySelector('[data-seam-start="hero-s2"]')?.closest('section')?.id ?? null,
    retired: document.querySelector('[data-seam-start="s3-s4"], [data-seam-end="s3-s4"]') !== null,
    spine: [...document.querySelectorAll('[data-spine-section]')].map((node) => node.getAttribute('data-spine-section')),
  }))
  expect(seam.start).toBe('section-hero')
  expect(seam.end).toBe('section-case')
  expect(seam.retired).toBe(false)
  expect(seam.spine?.length).toBeGreaterThan(0)
  for (const id of seam.spine ?? []) expect(sections.map((section) => section.id)).toContain(id)

  await expect(page.locator('#section-case')).not.toContainText('Reported completion')
  await expect(page.locator('#section-deliverables')).not.toContainText('Illustrative output specimens')
  await expect(page.locator('#section-deliverables')).toContainText('completion-contract.yaml')
  await expect(page.locator('#section-case')).toContainText('A customer asked to cancel and get a refund')
  await expect(page.locator('#section-case')).not.toContainText('Replay this case')
  await expect(page.locator('#section-case table')).toHaveCount(0)
})

test('desktop edges, gaps, and side-line clearance', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== '1440x900-light', 'Widths are set inside the test.')
  await ready(page)

  for (const width of [1280, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    const report = await page.evaluate(measure, false)
    expect(report.leftSpread, `${width}px left edges ${report.lefts.join(',')}`).toBeLessThanOrEqual(1)
    expect(report.maxGap, `${width}px gap ${report.maxGap} limit ${report.limit} via ${report.gapPair}`).toBeLessThanOrEqual(report.limit + 0.5)
  }

  for (let width = 1280; width <= 1440; width += 16) {
    await page.setViewportSize({ width, height: 900 })
    const report = await page.evaluate(measure, true)
    expect(report.clearance, `${width}px clearance ${report.clearance} near ${report.closest}`).toBeGreaterThanOrEqual(16)
  }
})

function measure(clearanceOnly: boolean) {
  const sections = [...document.querySelectorAll<HTMLElement>('main > section')]
  const boxes = sections.map((section) => {
    const container = section.querySelector<HTMLElement>('.container-editorial')
    const rect = (container ?? section).getBoundingClientRect()
    return { id: section.id, left: rect.left, top: rect.top, bottom: rect.bottom }
  })
  const lefts = boxes.map((box) => box.left)
  const leftSpread = Math.max(...lefts) - Math.min(...lefts)
  const probe = document.createElement('div')
  probe.style.height = 'var(--space-section)'
  probe.style.position = 'absolute'
  probe.style.visibility = 'hidden'
  document.body.appendChild(probe)
  const limit = probe.getBoundingClientRect().height + 48
  probe.remove()
  let maxGap = 0
  let gapPair = ''
  for (let index = 1; index < boxes.length; index += 1) {
    const gap = boxes[index].top - boxes[index - 1].bottom
    if (gap > maxGap) {
      maxGap = gap
      gapPair = `${boxes[index - 1].id} → ${boxes[index].id}`
    }
  }

  let clearance = Number.POSITIVE_INFINITY
  let closest = ''
  if (clearanceOnly) {
    const segments = [...document.querySelectorAll<HTMLElement>('.spine__segment')].map((node) => node.getBoundingClientRect())
    const lineRight = Math.max(...segments.map((rect) => rect.right))
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT)
    while (walker.nextNode()) {
      const node = walker.currentNode
      const value = node.textContent?.replace(/\s+/g, ' ').trim()
      if (!value) continue
      const range = document.createRange()
      range.selectNodeContents(node)
      for (const rect of range.getClientRects()) {
        if (rect.width < 1 || rect.height < 1 || rect.left < 0 || rect.right > window.innerWidth + 1) continue
        const hitsLine = segments.some((segment) => rect.bottom > segment.top + 1 && rect.top < segment.bottom - 1)
        if (!hitsLine) continue
        const gap = rect.left - lineRight
        if (gap < clearance) {
          clearance = gap
          closest = value.slice(0, 48)
        }
      }
    }
  }

  return { leftSpread, lefts, maxGap, gapPair, limit, clearance, closest }
}
