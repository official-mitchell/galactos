/* 2026-12-20: Paths expose pathLength so engagement icons can draw their strokes.
   2026-12-18: Follow-through is a clock. Execution is one box reached by a single arrow.
   2026-12-18: The waiting mark is a dashed open square so its static frame is not an empty checkbox.
   2026-12-17: MAX-1596 introduces shared drawings, status marks, and the theme-aware gallery. */
import { useEffect, useRef, useSyncExternalStore } from 'react'
import { isMotionPaused, subscribeMotion } from '../motion/store'
import './V3LineIcon.css'

// Drawings share a 32-unit grid, a non-scaling 1.5px stroke, and ink from their host.
const paths = {
  observe: ['M3 16s5-8 13-8 13 8 13 8-5 8-13 8-13-8-13-8Z', 'M20 16a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z'],
  verify: ['M16 3 26 7v8c0 6-5 11-10 14C11 26 6 21 6 15V7Z', 'm11 16 3.5 3.5 6.5-7'],
  clarify: ['M5 6h22v16H12l-7 5Z', 'M11 12h10M11 16h6'],
  repair: ['M27 5a7 7 0 0 1-8.5 8.5L9 25a3 3 0 0 1-4-4l11.5-9.5A7 7 0 0 1 25 3l-4 4 4 4Z'],
  'completion-contract': ['M7 3h12l6 6v20H7Z', 'M19 3v6h6M11 14h10m-10 5 2 2 4-4m-6 8h10'],
  'evidence-map': ['M4 13h6v6H4ZM22 5h6v6h-6Zm0 16h6v6h-6Z', 'M10 16h6V8h6m-6 8v8h6'],
  findings: ['M17 25H6V4h15v9M10 9h7m-7 5h5', 'M25 19a5 5 0 1 1-10 0 5 5 0 0 1 10 0Zm-1.5 3.5L28 27'],
  'test-plan': ['M11 6H6v22h20V6h-5M11 4h10v5H11Z', 'm10 15 2 2 4-4m3 4h3m-12 6h12'],
  'working-control': ['M5 8h22M5 16h22M5 24h22', 'M10 5v6m12 2v6m-9 2v6'],
  'runnable-tests': ['M4 6h24v20H4Z', 'm9 12 4 4-4 4m8 0h6M4 9h24'],
  'engineering-handoff': ['M3 9h10l3 3h13v13H3Z', 'M10 19h12m-4-4 4 4-4 4'],
  'request-read': ['M5 5h22v16H12l-7 5Z', 'M10 11h12m-12 5h8'],
  'policy-check': ['M7 4h18v24H7Z', 'M11 10h10m-10 4h6m-5 7 3 3 6-6'],
  'refund-call': ['M7 8h20v16H5V12', 'm10 4-4 4 4 4m1 4h8m-4-3v6'],
  'cancel-call': ['M5 7h22v20H5Zm0 6h22M10 4v6m12-6v6', 'm13 17 6 6m0-6-6 6'],
  'help-desk': ['M6 17v-2a10 10 0 0 1 20 0v7a5 5 0 0 1-5 5h-5', 'M6 15h4v8H6a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3Zm20 0h-4v8h4a3 3 0 0 0 3-3v-2a3 3 0 0 0-3-3Z'],
  definition: ['M5 9V5h5m12 0h5v4m0 14v4h-5m-12 0H5v-4', 'M11 9h10v14H11Zm3 5h4m-4 4h4'],
  authority: ['M4 7h24M4 25h24M17 7v18', 'M5 16h8m-3-3 3 3-3 3m11-6 6 6m0-6-6 6'],
  judgment: ['M16 4v23m-6 0h12M6 10l20-4', 'm7 10-4 9h8Zm18-3-4 9h8Z'],
  execution: ['M4 10h8m-3-3 3 3-3 3', 'M14 8h12v16H14Z'],
  'follow-through': ['M6 16a10 10 0 1 0 20 0 10 10 0 0 0-20 0', 'M16 16V9', 'M16 16l5 3'],
  'change-visibility': ['M4 22h5l4-11 5 13 4-7h6', 'M5 14V6h22v7m0 9v5H5v-2'],
  'system-record': ['M25 8a9 4 0 1 1-18 0 9 4 0 0 1 18 0ZM7 8v16a9 4 0 0 0 18 0V8M7 16a9 4 0 0 0 18 0'],
  'billing-schedule': ['M5 7h22v20H5Zm0 6h22M10 4v6m12-6v6', 'M10 18h3m5 0h3m-11 5h3'],
  'subscription-record': ['M5 7h22v20H5Zm0 6h22M10 4v6m12-6v6', 'M16 16v5m0 3h.01'],
  'payment-ledger': ['M7 4h18v24H7Z', 'M11 10h10m-10 6h10m-10 6h6'],
  'closed-ticket': ['M4 9h24v5a2 2 0 0 0 0 4v5H4v-5a2 2 0 0 0 0-4Z', 'm12 16 3 3 5-6'],
  confirmed: ['m7 16 6 6L25 10'],
  waiting: ['M8 8h16v16H8'],
} as const

export type V3LineIconName = keyof typeof paths
export const v3LineIconNames = Object.keys(paths) as V3LineIconName[]

const callbacks = new Map<Element, (visible: boolean) => void>()
let observer: IntersectionObserver | undefined

function watchVisibility(node: Element, callback: (visible: boolean) => void) {
  observer ??= new IntersectionObserver((entries) => {
    for (const entry of entries) callbacks.get(entry.target)?.(entry.isIntersecting)
  })
  callbacks.set(node, callback)
  observer.observe(node)
  return () => {
    observer?.unobserve(node)
    callbacks.delete(node)
  }
}

export function V3LineIcon({
  name,
  size = 32,
  className,
  animate = true,
  loop = false,
}: {
  name: V3LineIconName
  size?: number
  className?: string
  animate?: boolean
  /** Opt in only once per section, on a waiting mark. */
  loop?: boolean
}) {
  const ref = useRef<SVGSVGElement>(null)
  const repeats = name === 'waiting' && loop

  useEffect(() => {
    const node = ref.current
    if (!node || (!animate && !repeats) || typeof IntersectionObserver === 'undefined') return
    let visible = false
    function syncLoop() {
      node?.toggleAttribute('data-v3-icon-in-view', visible && !document.hidden)
    }
    const stop = watchVisibility(node, (inView) => {
      if (inView && animate && !repeats) {
        node.setAttribute('data-v3-icon-entered', '')
        stop()
      }
      if (repeats) {
        visible = inView
        syncLoop()
      }
    })
    if (repeats) document.addEventListener('visibilitychange', syncLoop)
    return () => {
      stop()
      if (repeats) {
        node.removeAttribute('data-v3-icon-in-view')
        document.removeEventListener('visibilitychange', syncLoop)
      }
    }
  }, [animate, repeats])

  return (
    <svg
      ref={ref}
      className={className ? `v3-line-icon ${className}` : 'v3-line-icon'}
      data-v3-icon={name}
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name].map((d) => <path key={d} d={d} pathLength={1} vectorEffect="non-scaling-stroke" />)}
    </svg>
  )
}

export function V3StatusMark({ status, loop = false }: { status: 'confirmed' | 'waiting'; loop?: boolean }) {
  const paused = useSyncExternalStore(subscribeMotion, isMotionPaused, () => false)
  return (
    <span className="v3-status-mark" data-v3-status={status}>
      <span className="visually-hidden">{status === 'confirmed' ? 'Enforcement control: ' : 'Waiting for confirmation: '}</span>
      <V3LineIcon name={status} size={20} animate={false} loop={loop && !paused} />
    </span>
  )
}

/** Mount in the development style guide; its theme is inherited from the page. */
export function V3LineIconGallery() {
  return (
    <ul className="v3-line-icon-gallery" aria-label="V3 line icons">
      {v3LineIconNames.map((name) => (
        <li key={name}>
          <V3LineIcon name={name} animate={false} />
          <span>{name}</span>
        </li>
      ))}
    </ul>
  )
}
