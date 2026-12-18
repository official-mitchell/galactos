/* 2026-12-17: MAX-1594. The merged Verification and Failure map share one section ID.
   2026-12-16: MAX-1573. The hybrid page has twelve section ids in sections.ts.
   2026-11-03: MAX-996 reads section ids from src/content/sections.ts. One source of truth. */
import fs from 'node:fs'

export function readSectionIds() {
  const source = fs.readFileSync(new URL('../src/content/sections.ts', import.meta.url), 'utf8')
  const ids = [...source.matchAll(/id:\s*'([^']+)'/g)].map((match) => match[1])
  if (!ids.length || new Set(ids).size !== ids.length) {
    throw new Error(`Expected unique section ids in src/content/sections.ts, found: ${ids.join(', ')}`)
  }
  return ids
}

export const VIEWPORTS = [
  { width: 1440, height: 900 },
  { width: 1280, height: 720 },
  { width: 768, height: 1024 },
  { width: 390, height: 844 },
]
