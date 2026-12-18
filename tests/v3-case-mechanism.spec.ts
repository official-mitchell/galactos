/* 2026-12-17: Verify v3 Case axes, Mechanism controls, and static scenario access. */
import { expect, test, type Page } from '@playwright/test'

const trace = ['Model', 'Retrieval', 'API', 'Queue', 'System of Record']
const scenario = (page: Page) => page.locator('#section-mechanism .s3-slide:visible')
const dot = (page: Page, name: string) => page.getByRole('button', { name, exact: true })
async function open(page: Page, search = '') {
  await page.route('**/*plausible.io/**', (route) =>
    route.fulfill({ contentType: 'application/javascript', body: '' }),
  )
  await page.goto(`/${search}`)
  await expect(page.locator('html')).toHaveAttribute('data-galactos-ready', 'true')
}

test('Case headline keeps the last two words together and workflow rows share axes', async ({ page }) => {
  await open(page, '?motion=final')
  await page.locator('.refund-wrap').scrollIntoViewIfNeeded()
  await page.evaluate(() => document.fonts.ready)
  const layout = await page.locator('#section-case').evaluate((section) => {
    const text = section.querySelector('h2')!.firstChild!
    const range = document.createRange()
    range.setStart(text, text.textContent!.lastIndexOf('still active.'))
    range.setEnd(text, text.textContent!.length)
    const positions = (selector: string) =>
      [...section.querySelectorAll(selector)].map((element) => {
        const { x, width } = element.getBoundingClientRect()
        return selector.endsWith('.refund-mark') ? x + width / 2 : x
      })
    return {
      lastWords: range.getClientRects().length,
      axes: [
        positions('.refund-row .refund-mark'),
        positions('.refund-copy strong'),
        positions('.refund-copy span'),
      ],
    }
  })
  expect(layout.lastWords).toBe(1)
  for (const axis of layout.axes) {
    expect(axis).toHaveLength(5)
    expect(Math.max(...axis) - Math.min(...axis)).toBeLessThanOrEqual(1)
  }
})

test('the ordered exhibit holds its size when scenarios change', async ({ page }) => {
  await open(page, '?motion=final')
  const diagram = page.locator('.s3-diagram')
  await diagram.scrollIntoViewIfNeeded()
  await page.evaluate(() => document.fonts.ready)
  const height = (await diagram.boundingBox())!.height
  await expect(scenario(page).locator('.s3-step-label')).toHaveText(trace)
  await expect(scenario(page).locator('.s3-terminal')).toHaveCSS('border-top-width', '1px')
  const stations = scenario(page).locator('.s3-station')
  const boxes = await stations.evaluateAll((items) => items.map((item) => {
    const { x, y, bottom } = item.getBoundingClientRect()
    return { x, y, bottom }
  }))
  const desktop = page.viewportSize()!.width >= 1000
  for (let i = 1; i < boxes.length; i++) {
    const axis = desktop ? 'x' : 'y'
    expect(boxes[i][axis]).toBeGreaterThan(boxes[i - 1][axis])
  }
  const terminal = (await scenario(page).locator('.s3-terminal').boundingBox())!
  const last = (await stations.last().boundingBox())!
  expect(terminal.y).toBeGreaterThanOrEqual(last.y + last.height)
  const lead = dot(page, 'Lead Follow-up')
  await lead.focus()
  await page.keyboard.press('Enter')
  await expect(lead).toHaveAttribute('aria-current', 'true')
  await expect(scenario(page)).toContainText('The account record opened.')
  await expect(scenario(page)).not.toContainText('Retry Risk')
  expect((await diagram.boundingBox())!.height).toBeCloseTo(height, 1)
  await dot(page, 'Invoice Collection').click()
  await expect(scenario(page).locator('.s3-step-label')).toHaveText(trace)
  await expect(scenario(page).getByText('Invoice Paid?')).toBeVisible()
  expect((await diagram.boundingBox())!.height).toBeCloseTo(height, 1)
})

test('rotation follows the dots, pauses on hover and focus, and wraps', async ({ page }) => {
  await page.clock.install()
  await open(page)
  const diagram = page.locator('.s3-diagram')
  await diagram.scrollIntoViewIfNeeded()
  const refund = dot(page, 'Cancel and Refund')
  const lead = dot(page, 'Lead Follow-up')
  const invoice = dot(page, 'Invoice Collection')
  await expect(refund).toHaveAttribute('aria-current', 'true')
  await diagram.hover()
  await page.clock.fastForward(8000)
  await expect(refund).toHaveAttribute('aria-current', 'true')
  await page.mouse.move(0, 0)
  await page.clock.fastForward(8000)
  await expect(lead).toHaveAttribute('aria-current', 'true')
  await invoice.focus()
  await page.clock.fastForward(8000)
  await expect(lead).toHaveAttribute('aria-current', 'true')
  await invoice.evaluate((button) => button.blur())
  await page.clock.fastForward(8000)
  await expect(invoice).toHaveAttribute('aria-current', 'true')
  await page.clock.fastForward(8000)
  await expect(refund).toHaveAttribute('aria-current', 'true')
  await page.getByRole('button', { name: 'Pause scenario rotation' }).click()
  await page.getByRole('button', { name: 'Start scenario rotation' }).evaluate((button) => button.blur())
  await page.mouse.move(0, 0)
  await page.clock.fastForward(8000)
  await expect(refund).toHaveAttribute('aria-current', 'true')
})

test('system reduced motion returns to the first exhibit and stops rotation', async ({ page }) => {
  await page.clock.install()
  await open(page)
  await dot(page, 'Invoice Collection').click()
  await expect(scenario(page)).toContainText('Invoice Paid?')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.clock.fastForward(16000)
  await expect(scenario(page)).toHaveCount(1)
  await expect(scenario(page)).toContainText('Subscription Canceled?')
  await expect(page.getByRole('button', { name: 'Pause scenario rotation' })).toHaveCount(0)
  await dot(page, 'Invoice Collection').click()
  await page.clock.fastForward(16000)
  await expect(scenario(page)).toContainText('Invoice Paid?')
})

test.describe('with JavaScript off', () => {
  test.use({ javaScriptEnabled: false })

  test('all three traces are readable without dead controls', async ({ page }) => {
    await page.goto('/')
    await expect(scenario(page)).toHaveCount(3)
    for (const slide of await scenario(page).all()) {
      await expect(slide.locator('.s3-step-label')).toHaveText(trace)
    }
    await expect(scenario(page).first().getByText('Payment Refunded?')).toBeVisible()
    await expect(page.locator('#section-mechanism button')).toHaveCount(0)
  })
})
