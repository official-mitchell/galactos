/* 2026-12-17: Six equal cells flip from signal to example on hover, focus, or tap.
   2026-12-17: Diagram loops and the stop control are gone.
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
import { useEffect, useId, useState } from 'react'
import { homeCopy } from '../../content/copy'
import { storySectionProps } from '../../content/sections'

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

function SignalCard({
  signal,
  Diagram,
  interactive,
}: {
  signal: (typeof text.signals)[number]
  Diagram: (typeof diagrams)[number]
  interactive: boolean
}) {
  const id = useId()
  const [hovered, setHovered] = useState(false)
  const [focused, setFocused] = useState(false)
  const [tapped, setTapped] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const open = !dismissed && (hovered || focused || tapped)

  useEffect(() => {
    if (!open) return
    const dismiss = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setTapped(false)
      setDismissed(true)
    }
    document.addEventListener('keydown', dismiss)
    return () => document.removeEventListener('keydown', dismiss)
  }, [open])

  return (
    <li
      className="recog-card"
      data-open={open}
      onPointerEnter={(event) => {
        if (event.pointerType !== 'mouse') return
        setHovered(true)
        setDismissed(false)
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === 'mouse') setHovered(false)
      }}
    >
      <div className="recog-face recog-front" aria-hidden={interactive && open ? true : undefined}>
        <h3 id={`${id}-title`}>{signal.title}</h3>
        <p className="recog-body">{signal.body}</p>
        <div className="recog-diagram-slot"><Diagram /></div>
      </div>
      {interactive && (
        <button
          type="button"
          className="recog-toggle"
          aria-labelledby={`${id}-title`}
          aria-controls={`${id}-example`}
          aria-describedby={open ? `${id}-description` : undefined}
          aria-expanded={open}
          onFocus={(event) => {
            if (!event.currentTarget.matches(':focus-visible')) return
            setFocused(true)
            setDismissed(false)
          }}
          onBlur={() => {
            setFocused(false)
            setTapped(false)
          }}
          onClick={() => {
            setTapped(!open)
            setDismissed(open)
          }}
        >
          <svg width="16" height="16" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M3 6h12m-3-3 3 3-3 3m3 3H3m3-3-3 3 3 3" />
          </svg>
        </button>
      )}
      <div
        id={`${id}-example`}
        className="recog-face recog-back"
        aria-hidden={interactive && !open ? true : undefined}
      >
        <p className="recog-back-title" aria-hidden="true">{signal.title}</p>
        <div className="recog-panel">
          <p id={`${id}-description`}>{signal.example}</p>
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
      </div>
    </li>
  )
}

export function Recognition() {
  const [interactive, setInteractive] = useState(false)
  useEffect(() => setInteractive(true), [])

  return (
    <section id="section-recognition" {...storySectionProps('section-recognition')} style={{ padding: '88px 0' }}>
      <div className="container-editorial">
        <h2 className="text-display-lg recog-title">{text.label}</h2>
        <ul className="recog-grid" role="list">
          {text.signals.map((signal, index) => (
            <SignalCard key={signal.title} signal={signal} Diagram={diagrams[index]} interactive={interactive} />
          ))}
        </ul>
      </div>
      <style>{`
        .recog-title { max-width: 16em; margin: 0 0 28px; }
        .recog-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          grid-auto-rows: 1fr;
          list-style: none;
          margin: 0;
          padding: 0;
          border-top: 1px solid var(--border-default);
          border-left: 1px solid var(--border-default);
        }
        .recog-card {
          display: grid;
          position: relative;
          min-width: 0;
          border-right: 1px solid var(--border-default);
          border-bottom: 1px solid var(--border-default);
          perspective: 1100px;
        }
        .recog-face {
          min-width: 0;
          padding: 24px;
          background: var(--surface-raised);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        html.js .recog-face { grid-area: 1 / 1; }
        html.js .recog-face[aria-hidden="true"], html.js .recog-card[data-open="false"] .recog-back {
          visibility: hidden;
        }
        html.no-js .recog-back { padding-top: 0; align-self: start; }
        html.no-js .recog-back-title { display: none; }
        .recog-back { color: var(--text-primary); background: var(--surface-base); }
        .recog-diagram-slot {
          display: grid;
          align-items: center;
          min-height: 176px;
          margin-top: auto;
        }
        .recog-body { margin: 0; color: var(--text-secondary); line-height: 1.45; }
        .recog-toggle {
          position: absolute;
          inset: 0;
          z-index: 1;
          padding: 0;
          border: 0;
          background: transparent;
          color: var(--text-secondary);
          cursor: pointer;
        }
        .recog-toggle svg { position: absolute; bottom: 6px; right: 8px; }
        .recog-toggle:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: -3px; }
        .recog-panel p { margin: 0 0 20px; line-height: 1.45; }
        .recog-panel dl { margin: 0; display: grid; gap: 8px; }
        .recog-panel div { display: grid; grid-template-columns: 5.75em minmax(0, 1fr); gap: 8px; align-items: baseline; }
        .recog-panel dt { font-weight: 700; }
        .recog-panel dt::before { content: ""; display: inline-block; width: 8px; height: 8px; margin-right: 6px; border-radius: 50%; background: var(--text-primary); vertical-align: 1px; }
        .recog-panel dt.is-actual { font-style: italic; }
        .recog-panel dt.is-actual::before { background: transparent; border: 1.5px solid var(--text-primary); }
        .recog-panel dd { margin: 0; }
        .recog-front h3, .recog-back-title {
          margin: 0;
          font-family: var(--font-display);
          font-size: 22px;
          font-weight: 650;
          line-height: 1.25;
          letter-spacing: -0.02em;
          color: var(--text-primary);
          text-align: left;
        }
        .recog-diagram { display: grid; gap: 12px; color: var(--text-primary); }
        .recog-row { display: flex; align-items: center; gap: 10px; min-height: 28px; max-width: 100%; }
        .recog-diagram svg { width: 28px; height: 28px; flex: 0 0 28px; }
        .recog-diagram .recog-node { width: 44px; height: 20px; flex-basis: 44px; }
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
        .recog-box svg { width: 32px; height: 32px; flex-basis: 32px; }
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
        .recog-evidence {
          display: grid;
          grid-template-columns: minmax(0, 1fr) 16px minmax(0, 1fr) 16px minmax(0, 1.2fr);
          align-items: center;
          justify-items: center;
          gap: 8px;
        }
        .recog-evidence .recog-arrow { width: 100%; }
        .recog-bit { display: grid; justify-items: center; gap: 6px; color: var(--text-primary); font-size: 15px; font-weight: 650; }
        .recog-rules { gap: 16px; }
        .recog-rule { display: grid; gap: 4px; }
        .recog-rule p, .recog-plain { margin: 0; line-height: 1.35; color: var(--text-primary); font-size: 16px; }
        .recog-plain { color: var(--text-secondary); }
        @media (prefers-reduced-motion: no-preference) {
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-card .recog-face {
            backface-visibility: hidden;
            visibility: visible;
            transition: transform 280ms var(--ease-in-out);
          }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-back { transform: rotateY(-180deg); }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-card[data-open='true'] .recog-front { transform: rotateY(180deg); }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-card[data-open='true'] .recog-back { transform: rotateY(0deg); }
        }
        @media (prefers-reduced-motion: reduce) {
          .recog-face, .recog-face * { transition-property: none; }
        }
        @media (max-width: 1100px) {
          .recog-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 680px) {
          .recog-grid { grid-template-columns: 1fr; grid-auto-rows: auto; }
          .recog-face { padding: 16px; }
          .recog-front h3, .recog-back-title { font-size: 20px; }
          .recog-diagram-slot { min-height: 144px; }
          .recog-handoff { justify-content: center; }
          .recog-tag { flex-basis: auto; }
          .recog-lane { align-items: flex-start; }
          .recog-box, .recog-doc { padding: 8px; }
          .recog-doc span { font-size: 18px; }
        }
        @media (max-width: 360px) {
          .recog-pair { grid-template-columns: 1fr; }
          .recog-manual .recog-arrow { transform: rotate(90deg); }
          .recog-evidence { grid-template-columns: 1fr; }
          .recog-evidence .recog-arrow { width: 14px; margin-block: 6px; transform: rotate(90deg); }
        }
      `}</style>
    </section>
  )
}
