/* 2026-12-17: Diagnostic artifacts sit between Engagement and Approach.
   2026-12-16: MAX-1573. Twelve reader questions, in sections.ts order, and the same order in App.tsx.
   2026-11-04: MAX-1011 §4.1. Named seams and the product-page ban. */
import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'
import { bannedProductPagePatterns, sections } from '../src/content/sections.ts'

const expected = [
  ['Hero', 'My workflow can report success and still be wrong.', 'trace continues down'],
  ['Refund case', 'Green steps do not prove the customer got what they asked for.', 'pending is not failed'],
  ['Local vs terminal success', 'Why does this happen?', "a different standard for 'done'"],
  ['"Done" has two meanings', 'What is the standard?', 'signature line'],
  ['Recognition', 'At least one of these is us, or this is not for us.', undefined],
  ['Cross-domain', 'Is this only support?', 'does this apply to us?'],
  ['Deliverables', 'I know what we would get, and why we would not just write it ourselves.', undefined],
  ['Failure map', 'They check much more than model output.', undefined],
  ['Method', 'Findings rest on evidence, and guesses are labeled as guesses.', undefined],
  ['Engagement', 'I can buy the diagnosis alone.', 'scope box'],
  ['Diagnostic artifacts', 'What would a diagnostic record actually contain?', undefined],
  ['Approach', 'Why trust this?', undefined],
  ['Invitation', 'I can describe one workflow without handing over data.', 'spine terminal node'],
] as const

test('each section has one reader question and the checklist seam', () => {
  assert.equal(sections.length, expected.length)
  const questions = sections.map((section) => section.readerQuestion)
  assert.equal(new Set(questions).size, expected.length)
  sections.forEach((section, index) => {
    const [label, question, seam] = expected[index]
    assert.equal(section.label, label)
    assert.equal(section.readerQuestion, question)
    assert.equal(section.seam, seam)
  })
})

test('App.tsx mounts sections.ts in the same order', () => {
  const app = readFileSync(join(dirname(fileURLToPath(import.meta.url)), '../src/App.tsx'), 'utf8')
  const main = app.slice(app.indexOf('<main'), app.indexOf('</main>'))
  const positions = sections.map((section) => main.indexOf(`<${section.component}`))
  positions.forEach((position, index) => {
    assert.ok(position >= 0, sections[index].component)
    if (index > 0) assert.ok(position > positions[index - 1], sections[index].component)
  })
})

test('section markup does not use banned product-page class names', () => {
  assert.deepEqual(
    [...bannedProductPagePatterns],
    ['feature-card grids', 'icon-title-text rows', 'pricing-card styling'],
  )
  const dir = join(dirname(fileURLToPath(import.meta.url)), '../src/components/sections')
  const banned = /feature-card|icon-title|pricing-card/
  for (const file of readdirSync(dir)) {
    if (!file.endsWith('.tsx')) continue
    const source = readFileSync(join(dir, file), 'utf8')
    assert.equal(banned.test(source), false, file)
    assert.match(source, /storySectionProps\(/)
  }
})
