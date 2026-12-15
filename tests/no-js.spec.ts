/* 2026-12-11: MAX-1552. Every v2 phrase is in the prerender, so it stays visible with JavaScript off.
   2026-11-04: MAX-1005. With JavaScript disabled, prerendered section text stays visible. */
import { expect, test } from '@playwright/test'
import { homeCopy } from '../src/content/copy'

function phrases(value: unknown): string[] {
  if (typeof value === 'string') return value.includes(' ') || value.length >= 8 ? [value] : []
  if (Array.isArray(value)) return value.flatMap(phrases)
  if (value && typeof value === 'object') return Object.values(value).flatMap(phrases)
  return []
}

test.use({ javaScriptEnabled: false })

test('text stays visible when JavaScript is off', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveClass(/no-js/)
  const hidden = await page.evaluate(() => {
    const main = document.querySelector('main')
    if (!main) return ['missing main']
    const faded = main.querySelectorAll<HTMLElement>('[style*="opacity: 0"], [style*="opacity:0"]')
    const offenders: string[] = []
    faded.forEach((el) => {
      if (getComputedStyle(el).opacity === '0') offenders.push((el.textContent || '').trim().slice(0, 40))
    })
    return offenders
  })
  expect(hidden).toEqual([])
  const shell = await page.evaluate(() => {
    const root = document.getElementById('root')
    const body = getComputedStyle(document.body)
    const rootStyle = root ? getComputedStyle(root) : null
    return {
      bodyHidden: body.visibility === 'hidden' || Number(body.opacity) === 0 || body.display === 'none',
      rootHidden: rootStyle
        ? rootStyle.visibility === 'hidden' || Number(rootStyle.opacity) === 0 || rootStyle.display === 'none'
        : true,
    }
  })
  expect(shell).toEqual({ bodyHidden: false, rootHidden: false })
  const main = page.locator('main')
  for (const phrase of phrases(homeCopy)) {
    await expect(main, phrase.slice(0, 60)).toContainText(phrase)
  }
})
