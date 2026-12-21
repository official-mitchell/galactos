/* 2026-12-09: the illustrative refund handoff agrees with the homepage contract. */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const root = new URL('../public/handoff/cancel-and-refund/', import.meta.url)
const contract = readFileSync(new URL('completion-contract.yaml', root), 'utf8')
const cases = JSON.parse(readFileSync(new URL('test-cases.json', root), 'utf8'))

test('the sample contract matches the homepage case', () => {
  assert.match(contract, /Illustrative/)
  assert.match(contract, /Renewal disabled by cutoff/)
  assert.match(contract, /Exactly one settlement/)
  assert.match(contract, /HTTP 200 from the refund call/)
})

test('the homepage cancellation is incomplete while the refund is pending', () => {
  const sample = cases.cases.find((item: { id: string }) => item.id === 'the-case-on-the-homepage')
  assert.equal(sample.subscription, 'active')
  assert.equal(sample.refund, 'pending')
  assert.equal(sample.expected, "Incomplete")
  assert.equal(sample.done, false)
})
