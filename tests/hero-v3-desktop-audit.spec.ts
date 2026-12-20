/* 2026-12-18: The success track is still short of the next step at 2.15s, and reaches Ticket with that step.
   2026-12-18: Verify that delaying the client entry never replaces the typing headline.
   2026-12-17: Verify v3 hero line breaks, evidence geometry, sequence and fallback. */
import { expect, test } from '@playwright/test'

const headline = 'Your AI workflow can say “done” before the real work is done.'
const hero = '#section-hero'

test('desktop hero copy, first-screen fit and diagram geometry', async ({ page }, testInfo) => {
  test.skip(!/^(1280|1440)x/.test(testInfo.project.name), 'Desktop revision')
  await page.goto('/?motion=final&shot=1')
  await page.evaluate(() => document.fonts.ready)
  await expect(page.getByRole('heading', { name: headline, exact: true })).toBeVisible()
  await expect(page.locator(`${hero} .hero-bracket-success`)).toHaveText('Local Success Signals')
  await expect(page.locator(`${hero} .hero-bracket-divergence`)).toHaveText('Actual Business Outcome')
  await expect(page.locator(`${hero} .hero-card-model .hero-card-body`)).toHaveText(
    'The model reads a subscription cancellation and payment refund request.',
  )
  expect(await page.locator(`${hero} .hero-card-mark`).allTextContents()).toEqual(['✓', '✓', '✓', '✓', '×'])
  expect(await page.locator(`${hero} .hero-attempt-ticks`).evaluate((el) =>
    getComputedStyle(el, '::before').backgroundImage)).toMatch(/repeating-linear-gradient/)

  const report = await page.locator(hero).evaluate((section) => {
    const node = (selector: string) => section.querySelector<HTMLElement>(selector)!
    const rect = (selector: string) => node(selector).getBoundingClientRect()
    const text = (selector: string) => {
      const walker = document.createTreeWalker(node(selector), NodeFilter.SHOW_TEXT)
      const range = document.createRange()
      const boxes: DOMRect[] = []
      while (walker.nextNode()) {
        range.selectNodeContents(walker.currentNode)
        boxes.push(...[...range.getClientRects()].filter((box) => box.width > 1))
      }
      return boxes
    }
    const lineCount = (selector: string) => new Set(text(selector).map(({ top }) => Math.round(top))).size
    const links = [...node('.hero-actions').querySelectorAll('a')].map((link) => {
      const { top, bottom } = link.getBoundingClientRect()
      return { label: link.textContent?.trim(), top, bottom }
    })
    return {
      width: rect('.hero-left').width,
      sizes: [node('h1'), node('.hero-intro'), node('.hero-card-model .hero-card-body'), node('.hero-card-api .hero-card-body')]
        .map((el) => parseFloat(getComputedStyle(el).fontSize)),
      ledeFont: getComputedStyle(node('.hero-intro')).fontFamily,
      lineCounts: [lineCount('h1'), lineCount('.hero-intro')],
      requestRight: rect('.hero-customer-request').right,
      bracketLeft: rect('.hero-bracket-success').left,
      progressLeft: rect('.hero-progress').left,
      ticketEnd: rect('.hero-step-ticket .hero-node').right,
      progressRight: rect('.hero-progress').right,
      copyBottoms: [rect('h1').bottom, rect('.hero-intro').bottom],
      links,
      viewportHeight: innerHeight,
      cardGaps: Array.from(section.querySelectorAll('.hero-card'), (card) =>
        card.getBoundingClientRect().bottom - card.lastElementChild!.getBoundingClientRect().bottom),
      nodeWidths: Array.from(section.querySelectorAll('.hero-node'), (mark) => mark.getBoundingClientRect().width),
    }
  })
  expect(report.width / 760).toBeGreaterThanOrEqual(1.25)
  expect(report.width / 760).toBeLessThanOrEqual(1.30)
  expect(report.lineCounts).toEqual([2, 2])
  expect(report.sizes[0]).toBe(testInfo.project.name.startsWith('1440') ? 90 : 80)
  expect(report.sizes[1]).toBe(22)
  expect(report.sizes[2]).toBeLessThan(report.sizes[3])
  expect(report.ledeFont).toContain('Fraunces')
  expect(report.requestRight).toBeLessThan(report.bracketLeft)
  expect(report.requestRight).toBeLessThan(report.progressLeft)
  expect(report.progressRight).toBeLessThan(report.ticketEnd)
  expect(report.links.map(({ label }) => label)).toEqual([
    'Walk me through the workflow', 'See what your engineers receive',
  ])
  expect(Math.max(...report.copyBottoms, ...report.links.map(({ bottom }) => bottom))).toBeLessThan(report.viewportHeight)
  expect(Math.max(...report.cardGaps)).toBeLessThanOrEqual(24)
  expect(Math.max(...report.nodeWidths) - Math.min(...report.nodeWidths)).toBeLessThanOrEqual(1)
  console.log(testInfo.project.name, report)
})

test('desktop sequence reveals the heading, pill and paced trace in order with one loop', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== '1440x900-light', 'One viewport is enough for the timing')
  await page.goto('/?shot=1', { waitUntil: 'domcontentloaded' })
  await expect(page.getByRole('heading', { name: headline, exact: true })).toHaveCount(1)
  await page.locator('.s3-diagram[data-mode]').waitFor()
  await expect(page.locator(`${hero} .hero-eyebrow`)).toHaveCSS('animation-name', 'hero-v3-pill')
  const sample = await page.locator(hero).evaluate((section) => {
    const timing = (selector: string, name: string, pseudo?: string) => {
      const style = getComputedStyle(section.querySelector(selector)!, pseudo)
      const ms = (value: string) => Math.round(parseFloat(value) * (value.endsWith('ms') ? 1 : 1000))
      if (style.animationName !== name) throw new Error(`${selector}: expected ${name}, got ${style.animationName}`)
      const start = ms(style.animationDelay)
      return { start, end: start + ms(style.animationDuration), iterations: Number(style.animationIterationCount) }
    }
    const lines = [...section.querySelectorAll('.hero-heading-line')].map((_, i) =>
      timing(`.hero-heading-line:nth-child(${i + 1})`, 'hero-v3-type', '::after'))
    const cards = ['model', 'api', 'job', 'ticket', 'outcome'].map((node) =>
      timing(`.hero-card-${node}`, 'hero-v3-enter'))
    return {
      lines,
      pill: timing('.hero-eyebrow', 'hero-v3-pill'),
      request: timing('.hero-customer-request', 'hero-v3-enter'),
      cards,
      infinite: [...section.querySelectorAll('*')].flatMap((element) =>
        [null, '::before', '::after'].flatMap((pseudo) => {
          const style = getComputedStyle(element, pseudo)
          return style.animationIterationCount === 'infinite' ? [style.animationName] : []
        })),
    }
  })
  expect(sample.lines[0].end).toBe(sample.lines[1].start)
  expect(sample.lines[1].end).toBe(sample.pill.start)
  expect(sample.pill.end).toBe(sample.request.start)
  expect(sample.pill.iterations).toBe(1)
  expect(sample.cards.map(({ start }, index) => start - (sample.cards[index - 1]?.start ?? sample.request.start)))
    .toEqual([500, 500, 500, 500, 500])
  expect(sample.infinite).toEqual(['hero-v3-shimmer'])

  const track = await page.locator(`${hero} .hero-progress`).evaluate((bar) => {
    const grow = bar.getAnimations().find((animation) => animation.animationName === 'hero-v3-progress')
    if (!grow) return null
    const scaleAt = (ms: number) => {
      grow.currentTime = ms
      return new DOMMatrix(getComputedStyle(bar).transform).a
    }
    return { early: scaleAt(2150), atTicket: scaleAt(1800 + 1500) }
  })
  expect(track?.early).toBeLessThan(0.3)
  expect(track?.atTicket).toBeGreaterThan(0.98)
})

test('desktop reduced motion shows the complete static hero', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== '1440x900-light', 'One viewport is enough for the fallback')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/?shot=1')
  const section = page.locator(hero)
  await expect(section.getByRole('heading', { name: headline, exact: true })).toBeVisible()
  await expect(section.getByText('For teams already running AI agents')).toHaveCSS('opacity', '1')
  await expect(section.getByText('Waiting for confirmation', { exact: true })).toHaveCount(1)
  expect(await section.evaluate((element) => element.getAnimations({ subtree: true }).length)).toBe(0)
})

test('slow client entry does not restart the prerendered headline', async ({ page }, testInfo) => {
  test.skip(!testInfo.project.name.startsWith('1440x'), 'Desktop hero types the headline')
  const errors: string[] = []
  page.on('pageerror', (error) => errors.push(error.message))
  let releaseEntry!: () => void
  const entryAllowed = new Promise<void>((resolve) => { releaseEntry = resolve })
  await page.route(/\/(?:src\/main\.tsx|assets\/index-[^/]+\.js)(?:\?.*)?$/, async (route) => {
    await entryAllowed
    await route.continue()
  })
  await page.goto('/', { waitUntil: 'commit' })
  const firstLine = page.locator(`${hero} .hero-heading-line`).first()
  try {
    await firstLine.waitFor()
    // Vite dev normally imports the CSS from the blocked entry; production links it in the document.
    if (await page.locator('script[src="/src/main.tsx"]').count()) {
      await page.addStyleTag({ url: '/src/components/sections/Hero.css' })
    }
    await expect.poll(() => firstLine.evaluate((node) => {
      const cover = getComputedStyle(node, '::after').transform
      return cover !== 'none' && new DOMMatrix(cover).a === 0
    })).toBe(true)
    const original = await firstLine.elementHandle()
    releaseEntry()
    await page.locator('.s3-diagram[data-mode]').waitFor()
    expect(await original!.evaluate((node) => node.isConnected)).toBe(true)
    const coverScale = await firstLine.evaluate((node) =>
      new DOMMatrix(getComputedStyle(node, '::after').transform).a,
    )
    expect(coverScale).toBe(0)
    expect(errors).toEqual([])
  } finally {
    releaseEntry()
  }
})

test.describe('no JavaScript', () => {
  test.use({ javaScriptEnabled: false })

  test('prerender contains the full hero, pill, customer request and outcome', async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== '1440x900-light', 'One viewport is enough for the fallback')
    await page.goto('/')
    await expect(page.locator('html')).toHaveClass('no-js')
    const section = page.locator(hero)
    await expect(section.getByRole('heading', { name: headline, exact: true })).toBeVisible()
    await expect(section.getByText('For teams already running AI agents')).toBeVisible()
    await expect(section.getByText('Customer request', { exact: true })).toBeVisible()
    await expect(section.getByText('Subscription still active', { exact: true })).toBeVisible()
  })
})
