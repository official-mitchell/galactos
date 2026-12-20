/* 2026-12-20: Proof art is a line drawing, and the warning still sits under it.
   2026-12-18: The contact entrance fades the copy and leaves the shared footer surface opaque.
   2026-12-17: Exercise the v3 cross-domain exhibit, contact band, and progressive entry motion. */
import { expect, test } from '@playwright/test'

test('cross-domain evidence uses compact illustrations and the approved language', async ({ page }) => {
  await page.goto('/?motion=final')
  await page.waitForFunction(() => document.documentElement.dataset.galactosReady === 'true')
  const proof = page.locator('#section-proof')
  const plates = proof.locator('.s5-card')
  await expect(plates).toHaveCount(2)
  await expect(proof.getByText('The model generated an answer using the knowledge base.', { exact: true })).toBeVisible()
  await expect(proof.locator('.s5-line strong')).toHaveText([
    'no follow-up was created', 'obsolete, conflicting, or unauthorized',
  ])
  for (const plate of await plates.all()) {
    const art = plate.locator('.is-missing .s5-art')
    await expect(art.getByText('Not verified')).toBeVisible()
    const image = await art.locator('svg.s5-icon').boundingBox()
    const label = await art.locator('.s5-warn').boundingBox()
    expect(image!.height).toBeLessThanOrEqual(100)
    expect(label!.y).toBeGreaterThanOrEqual(image!.y + image!.height)
  }
  if ((page.viewportSize()?.width ?? 0) >= 1440) {
    expect((await proof.locator('.s5-grid').boundingBox())!.height).toBeLessThanOrEqual(page.viewportSize()!.height)
  }
})

test('four contact cells keep the original verbs; contact and legal links share a band', async ({ page }) => {
  await page.goto('/?motion=final')
  await page.waitForFunction(() => document.documentElement.dataset.galactosReady === 'true')
  const contact = page.locator('#section-cta')
  const footer = page.locator('footer').last()
  await expect(contact.locator('.s11-verbs li')).toHaveText(['Observe', 'Verify', 'Clarify', 'Repair'])
  await expect(contact.locator('.s11-verbs li svg')).toHaveCount(4)
  expect(await contact.evaluate((el) => getComputedStyle(el).backgroundColor))
    .toBe(await footer.evaluate((el) => getComputedStyle(el).backgroundColor))
  const contactBounds = (await contact.boundingBox())!
  expect((await footer.boundingBox())!.y).toBeCloseTo(contactBounds.y + contactBounds.height, 0)
  await expect(footer.getByRole('link', { name: 'Privacy' })).toHaveAttribute('href', '/privacy')
  await expect(footer.getByRole('link', { name: 'Terms' })).toHaveAttribute('href', '/terms')
  await contact.getByRole('button', { name: 'Walk me through the workflow' }).click()
  for (const [label, token] of [['Name', 'name'], ['Company', 'organization'], ['Email', 'email']]) {
    await expect(contact.getByLabel(label, { exact: true })).toHaveAttribute('autocomplete', token)
  }
  await contact.getByRole('button', { name: 'Cancel' }).click()
  await expect(contact.getByRole('button', { name: 'Walk me through the workflow' })).toBeVisible()
})

test('contact entrance keeps the joined surface opaque', async ({ page }) => {
  await page.goto('/')
  await page.waitForFunction(() => document.documentElement.dataset.galactosReady === 'true')
  const contact = page.locator('#section-cta')
  const footer = page.locator('footer').last()
  await contact.scrollIntoViewIfNeeded()
  await expect(contact).toHaveClass(/v3-section-entered/)
  await expect(contact).toHaveCSS('opacity', '1')
  await expect(contact.locator('.container-editorial')).toHaveCSS('animation-name', 'v3-section-enter')
  expect(await contact.evaluate((el) => getComputedStyle(el).backgroundColor))
    .toBe(await footer.evaluate((el) => getComputedStyle(el).backgroundColor))
})

test('section entry triggers on scroll and stays in its final state', async ({ page }) => {
  await page.goto('/')
  await page.waitForFunction(() => document.documentElement.dataset.galactosReady === 'true')
  const proof = page.locator('#section-proof')
  await expect(proof).not.toHaveClass(/v3-section-entered/)
  await proof.scrollIntoViewIfNeeded()
  await expect(proof).toHaveClass(/v3-section-entered/)
  await expect(proof).toHaveCSS('opacity', '1')
  await page.locator('#section-hero').scrollIntoViewIfNeeded()
  await proof.scrollIntoViewIfNeeded()
  await expect(proof).toHaveClass(/v3-section-entered/)
  await expect(proof).toHaveCSS('opacity', '1')
})
