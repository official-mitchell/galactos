import { expect, test } from '@playwright/test'

const words = [
    'Your AI workflow can say',
    'Every component can report success',
    'Plain files your engineers can',
    'When Your Workflow Is',
    'Gaps appear when nobody follows',
    'two meanings',
    'Follow the',
    'We’ll audit one workflow',
    'Mitchell Opatowsky',
    'Have a workflow you don’t completely trust?',
  ]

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
  for (const phrase of words) {
    await expect(main, phrase.slice(0, 60)).toContainText(phrase)
  }
})

test('the method and all four exhibits are readable without JavaScript', async ({page}) => {
  await page.goto('/method#section-artifacts')
  await expect(page.locator('.method-book .ledger li')).toHaveCount(6)
  await expect(page.locator('#section-artifacts .exhibit')).toHaveCount(4)
  await expect(page.locator('.repair-plate')).toContainText('Reject the repair')
})
