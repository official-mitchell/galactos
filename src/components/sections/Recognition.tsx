/* 2026-12-17: Each signal has a headline, an explanation, and a closed Example disclosure.
   2026-12-17: Diagram loops and the stop control are gone. Tiles enter once and stay.
   The handoff is an arrow. Rules compare in words. The evidence trail ends at the gap.
   2026-12-17: The “you probably don’t need us” close and the rule above it are gone.
   2026-12-17: Larger signal diagrams, one staggered entrance, then six distinct loops.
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

function MissDiagram() {
  return (
    <div className="recog-diagram recog-miss" aria-hidden="true">
      {[0, 1, 2].map((row) => (
        <div className="recog-row" key={row}>
          <Play />
          <Arrow />
          <Node />
          <Arrow />
          {row === 2 ? <Bang /> : <Check tone="ok" />}
        </div>
      ))}
      <div className="recog-legend">
        <span><Play /> Local execution</span>
        <span className="is-bad-text"><Bang /> Intermittent miss</span>
      </div>
    </div>
  )
}

function ManualDiagram() {
  return (
    <div className="recog-diagram recog-pair recog-manual" aria-hidden="true">
      <div className="recog-box">
        <Gear />
        <span>Automated Action</span>
      </div>
      <span className="recog-handoff">Hands off <Arrow /></span>
      <div className="recog-box">
        <Person />
        <span>Manual Review</span>
      </div>
    </div>
  )
}

function DisagreeDiagram() {
  return (
    <div className="recog-diagram recog-pair" aria-hidden="true">
      <div className="recog-doc is-ok-fill">
        <strong>Workflow report</strong>
        <span>Completed</span>
      </div>
      <span className="recog-neq" aria-hidden="true">≠</span>
      <div className="recog-doc is-bad-fill">
        <strong>Billing system</strong>
        <span>Still active</span>
      </div>
    </div>
  )
}

function RetryDiagram() {
  return (
    <div className="recog-diagram recog-retry" aria-hidden="true">
      <div className="recog-lane">
        <span className="recog-tag">Runs once</span>
        <span className="recog-outcome">Sent</span>
      </div>
      <div className="recog-lane">
        <span className="recog-tag">Retry runs it twice</span>
        <span className="recog-outcome">Sent</span>
        <span className="recog-outcome is-extra">Sent again</span>
      </div>
    </div>
  )
}

function RulesDiagram() {
  return (
    <div className="recog-diagram recog-rules" aria-hidden="true">
      <div className="recog-rule">
        <strong>Workflow Rule</strong>
        <p>Still on the old version.</p>
      </div>
      <div className="recog-rule">
        <strong>Business Rule</strong>
        <p>Now on the new version.</p>
      </div>
      <p className="recog-plain">The rule changed. The workflow didn’t.</p>
    </div>
  )
}

function EvidenceDiagram() {
  return (
    <div className="recog-diagram recog-evidence" aria-hidden="true">
      <div className="recog-bit"><Play /><span>Started</span></div>
      <Arrow />
      <div className="recog-bit"><Check tone="ok" /><span>Reported</span></div>
      <Arrow />
      <div className="recog-missing">Evidence missing</div>
    </div>
  )
}

const diagrams = [MissDiagram, ManualDiagram, DisagreeDiagram, RetryDiagram, RulesDiagram, EvidenceDiagram]

export function Recognition() {
  const sectionRef = useRef<HTMLElement>(null)
  const [motionOk, setMotionOk] = useState(false)
  const [staged, setStaged] = useState(false)

  useEffect(() => {
    setMotionOk(!prefersReducedMotion())
  }, [])

  useEffect(() => {
    const node = sectionRef.current
    if (!node || !motionOk || staged) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setStaged(true)
      observer.disconnect()
    }, { threshold: 0.25 })
    observer.observe(node.querySelector('.recog-grid') ?? node)
    return () => observer.disconnect()
  }, [motionOk, staged])

  return (
    <section ref={sectionRef} id="section-recognition" {...storySectionProps('section-recognition')} style={{ padding: '88px 0' }}>
      <div className="container-editorial">
        <h2 className="text-display-lg recog-title">{text.label}</h2>
        <p className="recog-sub">{text.headline}</p>
        <ul className={`recog-grid${staged ? ' is-staged' : ''}`}>
          {text.signals.map((signal, index) => {
            const Diagram = diagrams[index]
            return (
              <li key={signal.title}>
                <h3>{signal.title}</h3>
                <p className="recog-body">{signal.body}</p>
                <Diagram />
                <details className="recog-example">
                  <summary>Example</summary>
                  <div className="recog-panel">
                    <p>{signal.example}</p>
                    <dl>
                      {signal.reported.map((line) => (
                        <div key={`reported-${line}`}>
                          <dt>Reported</dt>
                          <dd>{line}</dd>
                        </div>
                      ))}
                      {signal.actual.map((line) => (
                        <div key={`actual-${line}`}>
                          <dt className="is-actual">Actual</dt>
                          <dd>{line}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </details>
              </li>
            )
          })}
        </ul>
      </div>
      <style>{`
        .recog-title { max-width: 16em; margin: 0 0 10px; }
        .recog-sub {
          margin: 0 0 28px;
          font-family: var(--font-body);
          font-size: 18px;
          line-height: 1.4;
          color: var(--text-secondary);
        }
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
          min-height: 420px;
          padding: 22px 20px 18px;
          border-right: 1px solid var(--border-default);
          border-bottom: 1px solid var(--border-default);
          background: var(--surface-raised);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .recog-body { margin: 0; color: var(--text-secondary); line-height: 1.45; }
        .recog-example { margin-top: auto; }
        .recog-example summary {
          display: inline-flex;
          width: fit-content;
          padding: 4px 12px;
          border: 1px solid var(--border-strong);
          border-radius: 999px;
          background: var(--surface-base);
          cursor: pointer;
          font-weight: 650;
          list-style: none;
        }
        .recog-example summary::-webkit-details-marker { display: none; }
        .recog-example summary:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }
        .recog-panel {
          margin-top: 10px;
          padding: 12px;
          border: 1px solid var(--border-default);
          border-radius: 10px;
          background: var(--surface-base);
        }
        .recog-panel p { margin: 0 0 10px; }
        .recog-panel dl { margin: 0; display: grid; gap: 6px; }
        .recog-panel div { display: grid; grid-template-columns: 6.5em minmax(0, 1fr); gap: 8px; align-items: baseline; }
        .recog-panel dt { font-weight: 700; }
        .recog-panel dt::before { content: ""; display: inline-block; width: 8px; height: 8px; margin-right: 6px; border-radius: 50%; background: var(--text-primary); vertical-align: 1px; }
        .recog-panel dt.is-actual { font-style: italic; }
        .recog-panel dt.is-actual::before { background: transparent; border: 1.5px solid var(--text-primary); }
        .recog-panel dd { margin: 0; }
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
        .recog-legend, .recog-tag, .recog-plain { font-size: 15px; color: var(--text-secondary); }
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
        .recog-neq { font-family: var(--font-display); font-size: 28px; font-weight: 650; color: var(--text-primary); padding: 0 8px; }
        .recog-handoff {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          color: var(--text-secondary);
          font-size: 13px;
          font-weight: 650;
          white-space: nowrap;
        }
        .recog-lane { display: flex; align-items: center; gap: 10px; min-height: 44px; flex-wrap: wrap; }
        .recog-tag { flex: 0 0 9.5em; color: var(--text-primary); font-weight: 650; }
        .recog-outcome {
          padding: 6px 10px;
          border: 1px solid var(--border-default);
          border-radius: 8px;
          background: var(--surface-base);
          color: var(--text-primary);
          font-size: 15px;
          font-weight: 650;
        }
        .recog-outcome.is-extra { border-style: dashed; border-color: var(--text-primary); }
        .recog-missing {
          padding: 8px 10px;
          border: 1.5px dashed var(--accent-divergence);
          border-radius: 8px;
          color: var(--text-primary);
          background: var(--tint-divergence);
          font-weight: 650;
          font-size: 15px;
        }
        .recog-evidence { display: flex; align-items: center; gap: 10px; flex-wrap: nowrap; }
        .recog-bit { display: inline-flex; align-items: center; gap: 8px; color: var(--text-primary); font-size: 15px; font-weight: 650; }
        .recog-rules { gap: 16px; }
        .recog-rule { display: grid; gap: 4px; }
        .recog-rule p, .recog-plain { margin: 0; line-height: 1.35; color: var(--text-primary); font-size: 16px; }
        .recog-plain { color: var(--text-secondary); }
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
          html:not([data-motion='reduced']):not([data-motion='final']) .recog-grid.is-staged .recog-example {
            animation: recog-in 480ms cubic-bezier(0.22, 1, 0.36, 1) both;
          }
          html:not([data-motion='reduced']):not([data-motion='final']) .recog-grid.is-staged li:nth-child(1) .recog-example { animation-delay: 520ms; }
          html:not([data-motion='reduced']):not([data-motion='final']) .recog-grid.is-staged li:nth-child(2) .recog-example { animation-delay: 600ms; }
          html:not([data-motion='reduced']):not([data-motion='final']) .recog-grid.is-staged li:nth-child(3) .recog-example { animation-delay: 680ms; }
          html:not([data-motion='reduced']):not([data-motion='final']) .recog-grid.is-staged li:nth-child(4) .recog-example { animation-delay: 760ms; }
          html:not([data-motion='reduced']):not([data-motion='final']) .recog-grid.is-staged li:nth-child(5) .recog-example { animation-delay: 840ms; }
          html:not([data-motion='reduced']):not([data-motion='final']) .recog-grid.is-staged li:nth-child(6) .recog-example { animation-delay: 920ms; }
        }
        @keyframes recog-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: none; }
        }
        @media (prefers-reduced-motion: reduce) {
          .recog-grid li { animation: none; opacity: 1; }
        }
        @media (max-width: 1280px) {
          .recog-evidence { flex-direction: column; align-items: flex-start; }
          .recog-evidence .recog-arrow { transform: rotate(90deg); }
        }
        @media (max-width: 1000px) {
          .recog-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
          .recog-evidence { flex-direction: column; align-items: flex-start; }
          .recog-evidence .recog-arrow { transform: rotate(90deg); }
        }
        @media (max-width: 680px) {
          .recog-grid { grid-template-columns: 1fr; }
          .recog-grid h3 { font-size: 20px; }
          .recog-pair { grid-template-columns: 1fr; }
          .recog-handoff { justify-content: center; }
          .recog-handoff .recog-arrow { transform: rotate(90deg); }
          .recog-tag { flex-basis: auto; }
          .recog-lane { align-items: flex-start; }
          .recog-box, .recog-doc { width: min(100%, 280px); }
          .recog-evidence { flex-direction: column; align-items: flex-start; }
          .recog-evidence .recog-arrow { transform: rotate(90deg); }
        }
      `}</style>
    </section>
  )
}
