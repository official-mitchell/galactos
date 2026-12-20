/* 2026-12-09: Pause checks wait until the dev harness has registered.
   2026-11-04: MAX-1006 final/reduced settle, one-loop rule. MAX-1007 pause persistence.
   2026-11-04: MAX-1008 nothing is revealed only on hover.
   2026-11-04: Pause is set through the dev motion harness. The header button is gone. */
import { expect, test } from '@playwright/test'

test('final and reduced screenshots of data-anim match', async ({ page }) => {
  async function shot(mode: string) {
    await page.goto(`/?motion=${mode}&fixture=motion`)
    await page.evaluate(() => document.fonts.ready)
    return page.locator('[data-anim="lab"]').screenshot()
  }
  const finalShot = await shot('final')
  const reducedShot = await shot('reduced')
  expect(Buffer.compare(finalShot, reducedShot)).toBe(0)
})

test('two loops in view leave one playing, and pause stops it', async ({ page }) => {
  await page.goto('/?fixture=motion')
  await page.waitForFunction(() => Boolean((window as unknown as { __galactosMotion?: { setMotionPaused?: unknown } }).__galactosMotion?.setMotionPaused))
  await expect(page.locator('[data-loop="a"]')).toBeVisible()
  await page.waitForTimeout(400)
  const playing = await page.evaluate(() => {
    const motion = (window as unknown as { __galactosMotion: { activeLoopCount: () => number } }).__galactosMotion
    return motion.activeLoopCount()
  })
  expect(playing).toBe(1)
  await page.evaluate(() => {
    ;(window as unknown as { __galactosMotion: { setMotionPaused: (paused: boolean) => void } }).__galactosMotion.setMotionPaused(true)
  })
  await page.waitForTimeout(200)
  const paused = await page.evaluate(() => {
    const motion = (window as unknown as { __galactosMotion: { activeLoopCount: () => number } }).__galactosMotion
    return motion.activeLoopCount()
  })
  expect(paused).toBe(0)
})

test('pause persists across reload', async ({ page }) => {
  await page.goto('/')
  await page.waitForFunction(() => Boolean((window as unknown as { __galactosMotion?: { setMotionPaused?: unknown } }).__galactosMotion?.setMotionPaused))
  await page.evaluate(() => {
    ;(window as unknown as { __galactosMotion: { setMotionPaused: (paused: boolean) => void } }).__galactosMotion.setMotionPaused(true)
  })
  await expect.poll(async () => page.evaluate(() => localStorage.getItem('galactos-motion'))).toBe('paused')
  await page.reload()
  expect(await page.evaluate(() => localStorage.getItem('galactos-motion'))).toBe('paused')
})

test('header has no pause motion button', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('button', { name: /motion/i })).toHaveCount(0)
})

test('hover does not gate copy', async ({ page }) => {
  await page.goto('/')
  const gated = await page.locator('[data-reveal-on-hover]').count()
  expect(gated).toBe(0)
  await expect(page.locator('main')).toContainText('A customer asked to cancel and get a refund. The subscription is still active.')
})
