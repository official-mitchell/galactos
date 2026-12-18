/* 2026-12-18: Check desktop Verification row alignment with the keyboard pause control visible. */
import { expect, test } from '@playwright/test'

const offers = '#section-engagement'
const artifacts = '#section-artifacts'
const concepts = '#section-verification .fail-map'
const stepIcons = `${artifacts} .art-chain figure:not(.art-record) [data-v3-icon]`

test.beforeEach(async ({ page }) => {
  await page.route('**/*plausible.io/**', (route) =>
    route.fulfill({ contentType: 'application/javascript', body: '' }))
})

test('Engagement uses ruled offer cells and Artifacts preserves diagnostic context', async ({ page }) => {
  await page.goto('/?motion=final')
  const engagement = page.locator(offers)
  await expect(engagement.locator('h2')).toHaveText('We’ll audit one workflow and fix it if you choose.')
  await expect(engagement.locator('h2 br')).toHaveCount(1)
  await expect(engagement.locator('[data-v3-icon]')).toHaveCount(7)
  await expect(engagement.locator('img')).toHaveCount(0)
  await expect(engagement).not.toContainText(/You decide what happens next|You can take the findings/)
  for (const footer of await engagement.locator('.eng-foot').all()) {
    await expect(footer).toHaveCSS('font-weight', '400')
    const geometry = await footer.evaluate((el) => {
      const article = el.parentElement!
      return {
        tinted: getComputedStyle(article).backgroundColor !== getComputedStyle(el).backgroundColor,
        rule: getComputedStyle(el).borderTopWidth,
        widthMatch: el.getBoundingClientRect().width === article.clientWidth,
      }
    })
    expect(geometry).toEqual({ tinted: true, rule: '1px', widthMatch: true })
  }
  await expect(engagement.locator('.eng-handoff')).toHaveCSS('text-align', 'center')

  await expect(page.locator(stepIcons)).toHaveCount(5)
  await expect(page.locator(artifacts).locator('img')).toHaveCount(0)
  await expect(page.locator(artifacts).getByRole('list', { name: 'Audience' })).toHaveCount(4)
  await expect(page.locator(`${artifacts} .art-verify [data-v3-icon="confirmed"]`)).toHaveCount(3)
  await expect(page.locator(`${artifacts} .art-record`)).toHaveText([
    'Refund — pending settlement', 'Subscription — still active', 'Support system — ticket closed',
  ])
})

test('each Verification composition and control status matches the owner decision', async ({ page }) => {
  await page.goto('/?motion=final')
  const failureMap = page.locator(concepts)
  await expect(failureMap.locator('img')).toHaveCount(0)
  await expect(failureMap.locator('.fail-icon')).toHaveCount(6)
  expect(new Set(await failureMap.locator('.fail-icon').evaluateAll((icons) =>
    icons.map((icon) => icon.getAttribute('data-v3-icon')))).size).toBe(6)
  await expect(failureMap).not.toContainText(/(?:^|\s)Control:/)
  await expect(failureMap.locator('.fail-control:has([data-v3-status="confirmed"]) > span:last-child'))
    .toHaveText(['Limits outside the model', 'Enforced idempotency keys'])
  await expect(failureMap.locator('.fail-control:has([data-v3-status="waiting"]) > span:last-child'))
    .toHaveText(['Written completion contract', 'Versioned policy and sources', 'Later recheck, owned queue', 'Trace and regression tests'])
  for (const control of await failureMap.locator('.fail-control').all()) {
    await expect(control).toHaveCSS('text-align', 'center')
  }
})

test('desktop Verification rows share heading baselines with motion enabled', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== '390x844-light', 'This test sets both desktop viewports explicitly')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  for (const [width, height] of [[1440, 900], [1280, 720]]) {
    await page.setViewportSize({ width, height })
    await page.goto('/?motion=live')
    await page.evaluate(() => document.fonts.ready)
    const map = page.locator(concepts)
    const toggle = map.getByRole('button', { name: 'Pause waiting indicator' })
    await expect(toggle).toBeVisible()
    const waiting = map.locator('[data-v3-icon="waiting"]').first().locator('path')
    await toggle.scrollIntoViewIfNeeded()
    await expect(waiting).toHaveCSS('animation-iteration-count', 'infinite')
    for (const item of ['first', 'last']) {
      const positions = await map.locator(`.fail-group li:${item}-child h5`).evaluateAll((headings) =>
        headings.map((heading) => heading.getBoundingClientRect().top))
      expect(positions).toHaveLength(3)
      expect(Math.max(...positions) - Math.min(...positions), `${width}px ${item} row`).toBeLessThan(1)
    }
    await toggle.press('Enter')
    const resume = map.getByRole('button', { name: 'Resume waiting indicator' })
    await expect(resume).toBeFocused()
    await expect(waiting).toHaveCSS('animation-name', 'none')
    await resume.press('Space')
    await expect(toggle).toBeFocused()
    await expect(waiting).toHaveCSS('animation-iteration-count', 'infinite')
  }
})

test('icons enter once on scroll; the single waiting loop stops offscreen or on pause', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/?motion=live')
  const offer = page.locator(`${offers} [data-v3-icon="completion-contract"]`)
  await expect(page.locator('html')).toHaveAttribute('data-galactos-ready', 'true')
  await expect(offer).not.toHaveAttribute('data-v3-icon-entered')
  await offer.evaluate((el) => {
    el.addEventListener('animationstart', (event) => {
      if ((event as AnimationEvent).animationName === 'v3-icon-resolve') {
        el.setAttribute('data-test-entries', String(Number(el.getAttribute('data-test-entries')) + 1))
      }
    })
  })
  await offer.scrollIntoViewIfNeeded()
  await expect(offer).toHaveAttribute('data-test-entries', '1')
  await expect(offer).toHaveCSS('opacity', '1')

  const waiting = page.locator(`${concepts} [data-v3-icon="waiting"]`).first()
  const loopingPath = waiting.locator('path')
  await waiting.scrollIntoViewIfNeeded()
  await expect(loopingPath).toHaveCSS('animation-iteration-count', 'infinite')
  await expect(page.locator(`${concepts} [data-v3-icon-in-view]`)).toHaveCount(1)
  await page.getByRole('button', { name: 'Pause waiting indicator' }).click()
  await expect(loopingPath).toHaveCSS('animation-name', 'none')
  await page.getByRole('button', { name: 'Resume waiting indicator' }).click()
  await expect(loopingPath).toHaveCSS('animation-iteration-count', 'infinite')

  await offer.scrollIntoViewIfNeeded()
  await expect(loopingPath).toHaveCSS('animation-name', 'none')
  await expect(offer).toHaveAttribute('data-test-entries', '1')
})

test('reduced motion settles icon and waiting frames without an animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('data-galactos-ready', 'true')
  const waiting = page.locator(`${concepts} [data-v3-icon="waiting"]`).first()
  await waiting.scrollIntoViewIfNeeded()
  await expect(page.getByRole('button', { name: 'Pause waiting indicator' })).toBeHidden()
  await expect(waiting.locator('path')).toHaveCSS('animation-name', 'none')
  const offerIcon = page.locator(`${offers} [data-v3-icon]`).first()
  await offerIcon.scrollIntoViewIfNeeded()
  await expect(offerIcon).toHaveCSS('animation-name', 'none')
  await expect(offerIcon).toHaveCSS('opacity', '1')
})

test('all required icons have a static SVG in the no-JavaScript document', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ javaScriptEnabled: false, baseURL })
  try {
    const page = await context.newPage()
    await page.goto('/')
    await expect(page.locator('html')).toHaveClass('no-js')
    await expect(page.locator(`${offers} [data-v3-icon]`)).toHaveCount(7)
    await expect(page.locator(stepIcons)).toHaveCount(5)
    await expect(page.locator(`${concepts} [data-v3-icon]`)).toHaveCount(12)
    await expect(page.locator('[data-v3-icon-entered], [data-v3-icon-in-view]')).toHaveCount(0)
    await expect(page.locator(`${concepts} [data-v3-icon="waiting"]`).first().locator('path')).toHaveCSS('animation-name', 'none')
  } finally {
    await context.close()
  }
})
