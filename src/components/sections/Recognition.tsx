/* 2026-12-17: Larger signal diagrams, one staggered entrance, then six distinct loops.
   A quiet control stops the loops. Reduced motion and no JS keep the informative frame.
   The miss tracks and the handoff pair are centered under a left-aligned heading.
   2026-12-17: Editorial six-signal grid with vector diagrams. Heading is the former eyebrow.
   The operations intro line is gone. Diagrams reflow by column count, not by shrinking.
   2026-12-09: MAX-1542 text comes from homeCopy.recognition.
   2026-12-09: v2 recognition. Six signals and a way out. No meter, no cycling cards, no 37% figure.
   2026-11-05: MAX-1022 rebuilt to galactos-mock-recognition.png. */
import { useEffect, useRef, useState } from 'react'
import { homeCopy } from '../../content/copy'
import { storySectionProps } from '../../content/sections'
import { prefersReducedMotion } from '../../motion/reduced'

const text = homeCopy.recognition

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

function Play() {
  return (
    <svg viewBox="0 0 28 28" aria-hidden="true">
      <rect x="1" y="1" width="26" height="26" rx="6" {...stroke} />
      <path d="M11 9l8 5-8 5V9z" {...stroke} />
    </svg>
  )
}

function Check({ tone }: { tone: 'ok' | 'bad' }) {
  return (
    <svg viewBox="0 0 28 28" className={tone === 'ok' ? 'is-ok' : 'is-bad'} aria-hidden="true">
      <rect x="1" y="1" width="26" height="26" rx="6" fill="currentColor" stroke="none" />
      <path d="M8 14.5l4 4 8-9" fill="none" stroke="var(--on-accent)" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function Bang() {
  return (
    <svg viewBox="0 0 28 28" className="is-bad" aria-hidden="true">
      <rect x="1" y="1" width="26" height="26" rx="6" fill="currentColor" stroke="none" />
      <path d="M14 8v8M14 19.5h.01" fill="none" stroke="var(--on-accent)" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function Node() {
  return (
    <svg className="recog-node" viewBox="0 0 36 16" aria-hidden="true">
      <rect x="1" y="1" width="34" height="14" rx="7" {...stroke} />
      <circle cx="12" cy="8" r="2" fill="currentColor" stroke="none" />
      <circle cx="24" cy="8" r="2" fill="currentColor" stroke="none" />
    </svg>
  )
}

function Arrow() {
  return <span className="recog-arrow" aria-hidden="true" />
}

function Gear() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="3" {...stroke} />
      <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4L18 18M18 6l-1.6 1.6M7.6 16.4L6 18" {...stroke} />
    </svg>
  )
}

function Person() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="8" r="3.2" {...stroke} />
      <path d="M5.5 19.5c1.1-3.2 3.4-4.8 6.5-4.8s5.4 1.6 6.5 4.8" {...stroke} />
    </svg>
  )
}

function heldFrame(count: number): number {
  return count - 1
}

function playedFrame(tick: number, count: number, hold: number, phase: number): number {
  const cycle = count + hold
  const pos = (tick + phase) % cycle
  return Math.min(pos, count - 1)
}

function MissDiagram({ frame }: { frame: number }) {
  return (
    <div className="recog-diagram recog-miss" data-frame={frame} aria-hidden="true">
      {[0, 1, 2].map((row) => (
        <div className="recog-row" key={row}>
          <Play />
          <Arrow />
          <Node />
          <Arrow />
          {row === 2 && frame === 0 ? <Check tone="ok" /> : row === 2 ? <Bang /> : <Check tone="ok" />}
        </div>
      ))}
      <div className="recog-legend">
        <span><Play /> Local execution</span>
        <span className="is-bad-text"><Bang /> Intermittent miss</span>
      </div>
    </div>
  )
}

function ManualDiagram({ frame }: { frame: number }) {
  return (
    <div className="recog-diagram recog-pair recog-manual" data-frame={frame} aria-hidden="true">
      <div className="recog-box">
        <Gear />
        <span>Automated Action</span>
      </div>
      <span className="recog-handoff" aria-hidden="true"><Arrow /><i /></span>
      <div className="recog-box">
        <Person />
        <span>Manual Review</span>
      </div>
    </div>
  )
}

function DisagreeDiagram({ frame }: { frame: number }) {
  return (
    <div className="recog-diagram recog-pair" data-frame={frame} aria-hidden="true">
      <div className={`recog-doc is-ok-fill${frame === 0 ? ' is-focus' : ''}`}>
        <strong>Workflow report</strong>
        <span>Completed</span>
      </div>
      <span className="recog-neq" aria-hidden="true">≠</span>
      <div className={`recog-doc is-bad-fill${frame >= 1 ? ' is-focus' : ''}`}>
        <strong>Billing system</strong>
        <span>Still active</span>
      </div>
    </div>
  )
}

function RetryDiagram({ frame }: { frame: number }) {
  return (
    <div className="recog-diagram recog-retry" data-frame={frame} aria-hidden="true">
      <div className="recog-row">
        <span className="recog-tag">Intended</span>
        <Play />
        <Arrow />
        <Check tone="ok" />
      </div>
      <div className="recog-row recog-fork">
        <span className="recog-tag">Retry: duplicate action</span>
        <Play />
        <Arrow />
        <span className="recog-split">
          <Check tone="bad" />
          <Check tone="bad" />
        </span>
      </div>
    </div>
  )
}

function RuleTrack({ title, at }: { title: string; at: 1 | 2 }) {
  return (
    <div className="recog-rule">
      <strong>{title}</strong>
      <div className="recog-track" data-at={at}>
        <span>Old version</span>
        <span>New version</span>
        <i className="recog-mark" />
      </div>
    </div>
  )
}

function RulesDiagram({ frame }: { frame: number }) {
  const businessAt: 1 | 2 = frame === 0 ? 1 : 2
  return (
    <div className="recog-diagram recog-rules" data-frame={frame} aria-hidden="true">
      <RuleTrack title="Workflow Rule" at={1} />
      <RuleTrack title="Business Rule" at={businessAt} />
      <p className="recog-mismatch">
        <span>Mismatch</span>
        Illustrative: the workflow kept the old version.
      </p>
    </div>
  )
}

function EvidenceDiagram({ frame }: { frame: number }) {
  return (
    <div className="recog-diagram recog-evidence" data-frame={frame} aria-hidden="true">
      <div className="recog-row">
        <Play />
        <Arrow />
        <Check tone="ok" />
        <Arrow />
        <span className="recog-missing">Evidence missing</span>
        <Arrow />
        <Check tone="ok" />
      </div>
    </div>
  )
}

const stories = [
  { Diagram: MissDiagram, count: 2, hold: 3, phase: 0 },
  { Diagram: ManualDiagram, count: 2, hold: 2, phase: 1 },
  { Diagram: DisagreeDiagram, count: 3, hold: 2, phase: 2 },
  { Diagram: RetryDiagram, count: 3, hold: 2, phase: 0 },
  { Diagram: RulesDiagram, count: 3, hold: 3, phase: 1 },
  { Diagram: EvidenceDiagram, count: 4, hold: 2, phase: 3 },
]

export function Recognition() {
  const sectionRef = useRef<HTMLElement>(null)
  const [loops, setLoops] = useState(true)
  const [inView, setInView] = useState(false)
  const [motionOk, setMotionOk] = useState(false)
  const [tick, setTick] = useState(0)
  const [staged, setStaged] = useState(false)

  useEffect(() => {
    const reduced = prefersReducedMotion()
    setMotionOk(!reduced)
    if (reduced) setLoops(false)
  }, [])

  useEffect(() => {
    const node = sectionRef.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 },
    )
    observer.observe(node.querySelector('.recog-grid') ?? node)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!motionOk || !inView || staged) return
    setStaged(true)
  }, [motionOk, inView, staged])

  const playing = motionOk && loops && inView

  useEffect(() => {
    if (!playing) return
    const timer = window.setInterval(() => setTick((value) => value + 1), 1200)
    return () => window.clearInterval(timer)
  }, [playing])

  return (
    <section ref={sectionRef} id="section-recognition" {...storySectionProps('section-recognition')} style={{ padding: '88px 0' }}>
      <div className="container-editorial">
        <h2 className="text-display-lg recog-title">{text.label}</h2>
        <div className="recog-lead">
          <p className="recog-sub">{text.headline}</p>
          <button type="button" className="recog-loops" aria-pressed={loops} onClick={() => setLoops((value) => !value)}>
            Diagram loops {loops ? 'on' : 'off'}
          </button>
        </div>
        <ul className={`recog-grid${staged ? ' is-staged' : ''}`}>
          {text.signals.map((signal, index) => {
            const story = stories[index]
            const frame = playing
              ? playedFrame(tick, story.count, story.hold, story.phase)
              : heldFrame(story.count)
            return (
              <li key={signal}>
                <h3>{signal}</h3>
                <story.Diagram frame={frame} />
              </li>
            )
          })}
        </ul>
        <p className="recog-close">{text.notForYou}</p>
      </div>
      <style>{`
        .recog-title { max-width: 16em; margin: 0 0 10px; }
        .recog-lead { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin: 0 0 28px; }
        .recog-sub {
          margin: 0;
          font-family: var(--font-body);
          font-size: 18px;
          line-height: 1.4;
          color: var(--text-secondary);
        }
        .recog-loops {
          flex: 0 0 auto;
          min-height: 44px;
          padding: 4px 2px;
          border: 0;
          background: transparent;
          color: var(--text-secondary);
          font: 600 14px/1.2 var(--font-body);
          text-decoration: underline;
          text-underline-offset: 3px;
          cursor: pointer;
        }
        .recog-loops:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }
        .recog-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          list-style: none;
          margin: 0;
          padding: 0;
          border-top: 1px solid var(--border-default);
          border-left: 1px solid var(--border-default);
        }
        .recog-grid li {
          min-width: 0;
          min-height: 260px;
          padding: 22px 20px 18px;
          border-right: 1px solid var(--border-default);
          border-bottom: 1px solid var(--border-default);
          background: var(--surface-raised);
        }
        .recog-grid h3 {
          margin: 0 0 18px;
          font-family: var(--font-display);
          font-size: 22px;
          font-weight: 650;
          line-height: 1.25;
          letter-spacing: -0.02em;
          color: var(--text-primary);
          text-align: left;
        }
        .recog-diagram { display: grid; gap: 12px; color: var(--text-primary); }
        .recog-row { display: flex; align-items: center; gap: 10px; min-height: 40px; max-width: 100%; }
        .recog-evidence .recog-row, .recog-retry .recog-row { flex-wrap: wrap; }
        .recog-diagram svg { width: 36px; height: 36px; flex: 0 0 36px; }
        .recog-diagram .recog-node { width: 52px; height: 24px; flex-basis: 52px; }
        .recog-diagram .is-ok { color: var(--accent-success); }
        .recog-diagram .is-bad { color: var(--accent-divergence); }
        .recog-arrow {
          flex: 0 0 22px;
          height: 0;
          border-top: 1.75px solid var(--text-primary);
          position: relative;
        }
        .recog-arrow::after {
          content: "";
          position: absolute;
          right: -1px;
          top: -5px;
          border-top: 5px solid transparent;
          border-bottom: 5px solid transparent;
          border-left: 7px solid var(--text-primary);
        }
        .recog-legend, .recog-tag, .recog-mismatch { font-size: 15px; color: var(--text-secondary); }
        .recog-legend { display: flex; flex-wrap: wrap; gap: 12px 18px; margin-top: 6px; }
        .recog-legend span { display: inline-flex; align-items: center; gap: 8px; }
        .recog-legend svg { width: 22px; height: 22px; flex-basis: 22px; }
        .is-bad-text { color: var(--text-primary); }
        .is-bad-text svg { color: var(--accent-divergence); }
        .recog-miss { justify-items: center; }
        .recog-miss .recog-row, .recog-miss .recog-legend { justify-content: center; width: 100%; }
        .recog-pair { grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; justify-items: center; }
        .recog-box, .recog-doc {
          width: 100%;
          min-height: 104px;
          padding: 14px;
          border: 1.5px solid var(--text-primary);
          border-radius: 8px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 8px;
          font-size: 15px;
          line-height: 1.3;
          color: var(--text-primary);
        }
        .recog-box svg { width: 44px; height: 44px; flex-basis: 44px; }
        .recog-doc strong, .recog-rule strong { font-size: 15px; font-weight: 650; }
        .recog-doc span { font-family: var(--font-display); font-size: 22px; font-weight: 650; color: var(--text-primary); }
        .is-ok-fill { background: color-mix(in srgb, var(--accent-success) 16%, var(--surface-raised)); }
        .is-bad-fill { background: var(--tint-divergence); }
        .recog-doc.is-focus { outline: 2px solid var(--text-primary); outline-offset: 3px; }
        .recog-neq { font-family: var(--font-display); font-size: 28px; font-weight: 650; color: var(--text-primary); padding: 0 8px; }
        .recog-manual[data-frame="0"] .recog-box:first-child,
        .recog-manual[data-frame="1"] .recog-box:last-child { outline: 2px solid var(--text-primary); outline-offset: 3px; }
        .recog-handoff { position: relative; display: flex; align-items: center; width: 36px; }
        .recog-handoff i {
          position: absolute;
          left: 0;
          top: -5px;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--text-primary);
          transform: translateX(0);
          transition: transform 700ms ease;
        }
        .recog-manual[data-frame="1"] .recog-handoff i { transform: translateX(22px); }
        .recog-tag { flex: 1 1 8em; }
        .recog-split { display: flex; gap: 8px; }
        .recog-retry[data-frame="0"] .recog-split svg:last-child,
        .recog-retry[data-frame="1"] .recog-split svg:last-child { opacity: 0.28; }
        .recog-missing {
          padding: 8px 10px;
          border: 1.5px dashed var(--accent-divergence);
          border-radius: 8px;
          color: var(--text-primary);
          background: var(--tint-divergence);
          font-weight: 650;
          font-size: 15px;
        }
        .recog-evidence[data-frame="0"] .recog-row > :nth-child(n+3),
        .recog-evidence[data-frame="1"] .recog-row > :nth-child(n+5),
        .recog-evidence[data-frame="2"] .recog-row > :last-child { opacity: 0.28; }
        .recog-rules { gap: 14px; }
        .recog-rule { display: grid; gap: 8px; width: 100%; }
        .recog-track {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 8px;
        }
        .recog-track span {
          min-height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-default);
          border-radius: 8px;
          font-size: 14px;
          color: var(--text-primary);
        }
        .recog-track[data-at="2"] span:last-of-type,
        .recog-track[data-at="1"] span:first-of-type { border-color: var(--text-primary); font-weight: 650; }
        .recog-mark {
          position: absolute;
          top: 13px;
          left: 16%;
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--text-primary);
          box-shadow: 0 0 0 3px var(--surface-raised);
          transition: left 700ms ease;
        }
        .recog-track[data-at="2"] .recog-mark { left: 66%; }
        .recog-rules[data-frame="2"] .recog-rule:first-child .recog-track { outline: 2px solid var(--text-primary); outline-offset: 4px; }
        .recog-mismatch { margin: 0; line-height: 1.35; }
        .recog-mismatch span {
          display: inline-block;
          margin-right: 6px;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          font-size: 12px;
          color: var(--text-primary);
        }
        .recog-rules[data-frame="0"] .recog-mismatch,
        .recog-rules[data-frame="1"] .recog-mismatch { opacity: 0.4; }
        .recog-close {
          margin: 22px 0 0;
          padding-top: 18px;
          border-top: 1px solid var(--border-default);
          max-width: 78ch;
          font-size: 16px;
          line-height: 1.5;
          color: var(--text-secondary);
        }
        @media (prefers-reduced-motion: no-preference) {
          html:not([data-motion='reduced']):not([data-motion='final']) .recog-grid.is-staged li {
            animation: recog-in 640ms cubic-bezier(0.22, 1, 0.36, 1) both;
          }
          html:not([data-motion='reduced']):not([data-motion='final']) .recog-grid.is-staged li:nth-child(1) { animation-delay: 0ms; }
          html:not([data-motion='reduced']):not([data-motion='final']) .recog-grid.is-staged li:nth-child(2) { animation-delay: 80ms; }
          html:not([data-motion='reduced']):not([data-motion='final']) .recog-grid.is-staged li:nth-child(3) { animation-delay: 160ms; }
          html:not([data-motion='reduced']):not([data-motion='final']) .recog-grid.is-staged li:nth-child(4) { animation-delay: 240ms; }
          html:not([data-motion='reduced']):not([data-motion='final']) .recog-grid.is-staged li:nth-child(5) { animation-delay: 320ms; }
          html:not([data-motion='reduced']):not([data-motion='final']) .recog-grid.is-staged li:nth-child(6) { animation-delay: 400ms; }
        }
        @keyframes recog-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .recog-grid li { animation: none; opacity: 1; }
          .recog-mark, .recog-handoff i { transition: none; }
        }
        @media (max-width: 1000px) {
          .recog-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 680px) {
          .recog-lead { flex-direction: column; align-items: flex-start; }
          .recog-grid { grid-template-columns: 1fr; }
          .recog-grid h3 { font-size: 20px; }
          .recog-pair { grid-template-columns: 1fr; }
          .recog-handoff { transform: rotate(90deg); width: 36px; height: 22px; }
          .recog-tag { flex-basis: auto; }
          .recog-box, .recog-doc { width: min(100%, 280px); }
        }
      `}</style>
    </section>
  )
}
