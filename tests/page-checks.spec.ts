import { expect, test } from '@playwright/test'

const words = [
    'Your AI workflow can say',
    'A customer asked to cancel and get a refund.',
    'Plain files your engineers can',
    'When this is worth',
    'Why didn’t we',
    'Six ways a finished workflow isn’t finished',
    'Try this on',
    'Follow the',
    'Investigate one workflow.',
    'Who does the',
    "Have a workflow you don't completely trust?",
  ]

test('the page does not scroll sideways at 320 or 390', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== '390x844-light', 'Widths are set inside the test')
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 844 })
    await page.goto('/?motion=final&shot=1')
    await page.waitForFunction(() => document.documentElement.dataset.galactosReady === 'true')
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    expect(overflow, `${width}px horizontal overflow`).toBeLessThanOrEqual(1)
  }
})

test('motion does not loop or lock the scroll', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== '390x844-light', 'One viewport is enough')
  await page.goto('/?motion=final&shot=1')
  await page.waitForFunction(() => document.documentElement.dataset.galactosReady === 'true')
  const looping = await page.evaluate(() =>
    document.getAnimations().filter((animation) => animation.effect?.getComputedTiming().iterations === Infinity).length,
  )
  expect(looping).toBe(0)
  const before = await page.evaluate(() => window.scrollY)
  await page.evaluate(() => window.scrollTo(0, 800))
  await expect.poll(async () => page.evaluate(() => window.scrollY)).toBeGreaterThan(before)
})

test('reduced motion still shows the full section sequence', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== '390x844-light', 'One viewport is enough')
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await page.waitForFunction(() => document.documentElement.dataset.galactosReady === 'true')
  const main = page.locator('main')
  for (const phrase of words) {
    await expect(main, phrase.slice(0, 60)).toContainText(phrase)
  }
})
