/* 2026-12-11: MAX-1553. Five contact-path events, with no form fields in the payload. */
import { expect, test } from '@playwright/test'

test('contact path sends five events and no form fields', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== '390x844-light', 'One viewport is enough')
  await page.addInitScript(() => {
    const events: { name: string; keys: string[] }[] = []
    ;(window as unknown as { __contactEvents: typeof events }).__contactEvents = events
    window.addEventListener('galactos:analytics', (event) => {
      const detail = (event as CustomEvent<Record<string, string>>).detail
      events.push({ name: detail.name, keys: Object.keys(detail) })
    })
  })
  await page.route('**/*workers.dev/**', (route) =>
    route.fulfill({ status: 200, contentType: 'application/json', body: '{"ok":true}' }),
  )
  await page.goto('/?shot=1')

  await page.locator('#section-hero').getByRole('link', { name: 'Walk me through the workflow' }).click()
  await page.locator('#section-deliverables').scrollIntoViewIfNeeded()
  await expect.poll(async () => page.evaluate(() => (window as unknown as { __contactEvents: { name: string }[] }).__contactEvents.map((event) => event.name))).toContain('deliverables_view')

  await page.locator('#section-cta').getByRole('button', { name: 'Walk me through the workflow' }).click()
  await page.locator('#f-name').focus()
  await page.locator('#f-email').fill('ada@example.com')
  await page.locator('#section-cta').getByRole('button', { name: 'Send' }).click()

  const contactNames = [
    'hero_cta',
    'nav_click',
    'deliverables_view',
    'form_open',
    'form_sent',
  ]
  const readEvents = () => page.evaluate(() => (
    window as unknown as { __contactEvents: { name: string; keys: string[] }[] }
  ).__contactEvents)
  await expect.poll(async () => (await readEvents())
    .map((event) => event.name)
    .filter((name) => contactNames.includes(name))).toEqual(contactNames)

  // Check the payload keys of every captured event, including unrelated section views.
  const keys = (await readEvents()).flatMap((event) => event.keys)
  expect(keys.every((key) => key === 'name' || key === 'target')).toBe(true)
  expect(keys).not.toContain('email')
})

test('a rejected send records form_failed', async ({ page }, testInfo) => {
  test.skip(testInfo.project.name !== '390x844-light', 'One viewport is enough')
  const names: string[] = []
  await page.exposeFunction('__recordContact', (name: string) => {
    names.push(name)
  })
  await page.addInitScript(() => {
    window.addEventListener('galactos:analytics', (event) => {
      const detail = (event as CustomEvent<{ name: string }>).detail
      void (window as unknown as { __recordContact: (name: string) => void }).__recordContact(detail.name)
    })
  })
  await page.route('**/*workers.dev/**', (route) =>
    route.fulfill({ status: 500, contentType: 'application/json', body: '{"ok":false}' }),
  )
  await page.goto('/?shot=1')
  await page.locator('#section-cta').getByRole('button', { name: 'Walk me through the workflow' }).click()
  await page.locator('#f-email').fill('ada@example.com')
  await page.locator('#section-cta').getByRole('button', { name: 'Send' }).click()
  await expect.poll(() => names).toContain('form_failed')
})
