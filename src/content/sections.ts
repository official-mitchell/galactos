/* 2026-12-18: Respect reduced motion when navigating between section anchors.
   2026-12-17: MAX-1594 retires the standalone Failure map anchor; its content lives in Verification.
   2026-12-17: MAX-1581 removes the archived Approach section from the live section order.
   2026-12-17: Diagnostic artifacts sit between Engagement and Approach. Approach id stays section-credibility.
   2026-12-16: MAX-1573 hybrid order. Twelve sections, labels match the page:
   Hero, Refund case, Local vs terminal success, "Done" has two meanings,
   Recognition, Cross-domain, Deliverables, Failure map, Method, Engagement,
   Approach, Invitation. Header anchors stay Deliverables, Method, Engagement.
   2026-12-09: Trust stays out until the bio exists.
   2026-11-05: Approach DOM id stays section-credibility.
   2026-11-03: single source of section anchors.
   2026-11-04: MAX-1011 readerQuestion and seam on each section. Owner read-through stays unsigned.
   2026-11-04: MAX-1013 nav labels resolve through navAnchors. */
import { prefersReducedMotion } from '../motion/reduced.ts'

export type SectionEntry = {
  number: string
  id: string
  act: 'I' | 'II' | 'III' | 'IV' | 'V'
  label: string
  component: string
  /** The single reader question this section answers. */
  readerQuestion: string
  /** Handoff into the next seam. Absent when the checklist names no seam. */
  seam?: string
}

/** Checklist §4.1 item 12. Do not introduce these layouts in section markup. */
export const bannedProductPagePatterns = [
  'feature-card grids',
  'icon-title-text rows',
  'pricing-card styling',
] as const

/** v0.5 reading order. Preserve the original numbers for existing anchors. */
export const sections: SectionEntry[] = [
  {
    number: '01',
    id: 'section-hero',
    act: 'I',
    label: 'Hero',
    component: 'Hero',
    readerQuestion: 'My workflow can report success and still be wrong.',
    seam: 'trace continues down',
  },
  {
    number: '02',
    id: 'section-case',
    act: 'I',
    label: 'Refund case',
    component: 'CaseStudy',
    readerQuestion: 'Green steps do not prove the customer got what they asked for.',
    seam: 'pending is not failed',
  },
  {
    number: '07',
    id: 'section-deliverables',
    act: 'II',
    label: 'Deliverables',
    component: 'Handoff',
    readerQuestion: 'I know what we would get, and why we would not just write it ourselves.',
  },
  {
    number: '05',
    id: 'section-recognition',
    act: 'II',
    label: 'Recognition',
    component: 'RecognitionGrid',
    readerQuestion: 'At least one of these is us, or this is not for us.',
  },
  {
    number: '03',
    id: 'section-mechanism',
    act: 'I',
    label: 'Local vs terminal success',
    component: 'Explanation',
    readerQuestion: 'Why does this happen?',
    seam: "a different standard for 'done'",
  },
  {
    number: '04',
    id: 'section-verification',
    act: 'II',
    label: '"Done" has two meanings',
    component: 'Comparison',
    readerQuestion: 'What is the standard?',
    seam: 'signature line',
  },
  {
    number: '06',
    id: 'section-proof',
    act: 'IV',
    label: 'Self-check',
    component: 'SelfCheck',
    readerQuestion: 'How can I check five cases?',
  },
  {
    number: '09',
    id: 'section-method',
    act: 'III',
    label: 'Method',
    component: 'Walkthrough',
    readerQuestion: 'Findings rest on evidence, and guesses are labeled as guesses.',
  },
  {
    number: '10',
    id: 'section-engagement',
    act: 'IV',
    label: 'Engagement',
    component: 'EngagementPath',
    readerQuestion: 'I can buy the diagnosis alone.',
    seam: 'scope box',
  },
  {
    number: '10b',
    id: 'section-artifacts',
    act: 'IV',
    label: 'Practitioner',
    component: 'Practitioner',
    readerQuestion: 'Who will do the work?',
  },
  {
    number: '12',
    id: 'section-cta',
    act: 'V',
    label: 'Invitation',
    component: 'FinalCta',
    readerQuestion: 'I can describe one workflow without handing over data.',
    seam: 'spine terminal node',
  },
]

export function sectionById(id: string): SectionEntry {
  const entry = sections.find((section) => section.id === id)
  if (!entry) throw new Error(`Unknown section id: ${id}`)
  return entry
}

/** DOM markers so a section carries exactly one reader question and its seam handoff. */
export function storySectionProps(id: string): {
  'data-reader-question': string
  'data-seam'?: string
} {
  const entry = sectionById(id)
  return {
    'data-reader-question': entry.readerQuestion,
    ...(entry.seam ? { 'data-seam': entry.seam } : {}),
  }
}

const NAV_SECTION_NUMBERS = {
  deliverables: '07',
  method: '09',
  engagement: '10',
  practitioner: '10b',
  workflow: '12',
  hero: '01',
} as const

export type NavAnchorKey = keyof typeof NAV_SECTION_NUMBERS

function sectionByNumber(number: string): SectionEntry {
  const entry = sections.find((section) => section.number === number)
  if (!entry) throw new Error(`Missing section ${number}`)
  return entry
}

export const navAnchors: Record<NavAnchorKey, SectionEntry> = {
  deliverables: sectionByNumber(NAV_SECTION_NUMBERS.deliverables),
  method: sectionByNumber(NAV_SECTION_NUMBERS.method),
  engagement: sectionByNumber(NAV_SECTION_NUMBERS.engagement),
  practitioner: sectionByNumber(NAV_SECTION_NUMBERS.practitioner),
  workflow: sectionByNumber(NAV_SECTION_NUMBERS.workflow),
  hero: sectionByNumber(NAV_SECTION_NUMBERS.hero),
}

export function sectionHref(key: NavAnchorKey): string {
  return `#${navAnchors[key].id}`
}

export function scrollTo(href: string): void {
  const id = href.startsWith('#') ? href.slice(1) : href
  document.getElementById(id)?.scrollIntoView({
    block: 'start',
    behavior: prefersReducedMotion() ? 'instant' : 'smooth',
  })
}
