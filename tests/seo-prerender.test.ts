/* 2026-12-17: Verify approved v3 heading changes and that removed copy stays out of the prerender.
   2026-12-17: MAX-1581/1582 verify the prerendered archive cut and new Deliverables headline.
   2026-11-06: MAX-1029. Checks built HTML for the canonical sentence and section copy.
   Changelog: 2026-11-06 added the built-HTML assertions for /, /privacy, and /terms. */
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { CANONICAL_DEFINITION } from '../src/content/copy.ts'

const home = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8')
const privacy = readFileSync(new URL('../dist/privacy/index.html', import.meta.url), 'utf8')
const terms = readFileSync(new URL('../dist/terms/index.html', import.meta.url), 'utf8')

function attr(html: string, pattern: RegExp): string {
  const match = html.match(pattern)
  assert.ok(match, pattern.source)
  return match[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&lt;/g, '<')
}

test('canonical definition is identical in meta, Open Graph, JSON-LD, and the visible page', () => {
  assert.equal(attr(home, /<meta name="description" content="([^"]*)"/), CANONICAL_DEFINITION)
  assert.equal(attr(home, /<meta property="og:description" content="([^"]*)"/), CANONICAL_DEFINITION)
  const json = home.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)
  assert.ok(json)
  assert.equal(JSON.parse(json[1]).description, CANONICAL_DEFINITION)
  assert.equal(JSON.parse(json[1])['@type'], 'Organization')
  const visible = home.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
  assert.ok(visible.includes(CANONICAL_DEFINITION))
})

test('view-source of / contains the H1 and each section headline', () => {
  const phrases = [
    'Your AI workflow can say',
    'A customer asked to cancel and get a refund. The subscription is still active.',
    'When This Becomes a Galactos Problem',
    'Plain files your engineers can read, compare, and keep.',
    "Six ways a finished workflow isn't finished.",
    'Follow the outcome.',
    'We’ll audit one workflow and fix it if you choose.',
    'Reliability Diagnostic Artifacts in Depth',
    "Have a workflow you don't completely trust?",
  ]
  const visible = home
    .replace(/<script[\s\S]*?<\/script>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
  assert.match(home, /<h1[\s\S]*?Your AI workflow can say/)
  for (const phrase of phrases) assert.ok(visible.includes(phrase), phrase)
  assert.doesNotMatch(home, /id="section-credibility"/)
  assert.doesNotMatch(visible, /Done When Both Are True|These Do Not Prove It|Any one of these is reason to check/)
})

test('privacy and terms are prerendered documents', () => {
  assert.match(privacy, /<h1[^>]*>Privacy<\/h1>/)
  assert.match(terms, /<h1[^>]*>Terms<\/h1>/)
  assert.match(privacy, /rel="canonical" href="https:\/\/galactos\.io\/privacy"/)
  assert.match(terms, /rel="canonical" href="https:\/\/galactos\.io\/terms"/)
})

test('share and crawl files ship with the build', () => {
  const robots = readFileSync(new URL('../dist/robots.txt', import.meta.url), 'utf8')
  const sitemap = readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8')
  const missing = readFileSync(new URL('../dist/404.html', import.meta.url), 'utf8')
  assert.match(robots, /Sitemap: https:\/\/galactos\.io\/sitemap\.xml/)
  assert.match(sitemap, /https:\/\/galactos\.io\/privacy/)
  assert.match(missing, /Page not found/)
  assert.match(home, /og:image" content="https:\/\/galactos\.io\/og\.png"/)
  assert.match(home, /rel="icon" href="\/favicon\.ico"/)
})
