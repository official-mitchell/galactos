/* 2026-12-18: Phone diagrams show the failure itself. The corner replay mark is gone.
   The rare miss plays row by row and loops. The other five diagrams are readable without a key.
   2026-12-17: Six equal cells flip from signal to example on hover, focus, or tap.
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
  return (
    <svg className="recog-arrow" viewBox="0 0 32 12" aria-hidden="true">
      <path d="M1 6h24M20 2l6 4-6 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Agent() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="8" width="16" height="11" rx="3" {...stroke} />
      <circle cx="9" cy="13" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="15" cy="13" r="1.1" fill="currentColor" stroke="none" />
      <path d="M12 8V4.5" {...stroke} />
      <circle cx="12" cy="3.4" r="1.1" fill="currentColor" stroke="none" />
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
        <div className="recog-row recog-part" key={row}>
          <span className="recog-step"><Play /></span>
          <span className="recog-step is-draw"><Arrow /></span>
          <span className="recog-step"><Node /></span>
          <span className="recog-step is-draw"><Arrow /></span>
          <span className="recog-step">{row === 2 ? <Bang /> : <Check tone="ok" />}</span>
        </div>
      ))}
    </div>
  )
}

function ManualDiagram() {
  return (
    <div className="recog-diagram recog-pair recog-manual" aria-hidden="true">
      <div className="recog-box recog-part">
        <Agent />
        <span>Agent marks it done</span>
      </div>
      <span className="recog-join"><Arrow /></span>
      <div className="recog-box recog-part">
        <Person />
        <span>A person still checks</span>
      </div>
    </div>
  )
}

function DisagreeDiagram() {
  return (
    <div className="recog-diagram recog-pair recog-disagree" aria-hidden="true">
      <div className="recog-doc is-ok-fill recog-part">
        <strong>Workflow report</strong>
        <span>Completed</span>
      </div>
      <span className="recog-neq" aria-hidden="true">≠</span>
      <div className="recog-doc is-bad-fill recog-part">
        <strong>Billing system</strong>
        <span>Still active</span>
      </div>
    </div>
  )
}

function RetryDiagram() {
  return (
    <div className="recog-diagram recog-retry" aria-hidden="true">
      <div className="recog-lane recog-part">
        <span className="recog-tag">Once</span>
        <span className="recog-outcome">Sent</span>
      </div>
      <div className="recog-lane recog-part">
        <span className="recog-tag">Retry</span>
        <span className="recog-outcome">Sent</span>
        <span className="recog-outcome is-extra">Sent again</span>
      </div>
    </div>
  )
}

function RulesDiagram() {
  return (
    <div className="recog-diagram recog-rules" aria-hidden="true">
      <div className="recog-rule recog-part">
        <strong>Workflow</strong>
        <span className="recog-version is-old">Old version</span>
      </div>
      <div className="recog-rule recog-part">
        <strong>Business rule</strong>
        <span className="recog-version is-new">New version</span>
      </div>
      <p className="recog-plain">The business rule is new. The workflow still uses the old one.</p>
    </div>
  )
}

function EvidenceDiagram() {
  return (
    <div className="recog-diagram recog-scatter" aria-hidden="true">
      <span className="recog-chip recog-part">API</span>
      <span className="recog-chip recog-part">Model</span>
      <span className="recog-chip recog-part">Tool call</span>
      <span className="recog-origin recog-part">Start unclear</span>
      <span className="recog-chip recog-part">Context</span>
      <span className="recog-chip recog-part">System</span>
    </div>
  )
}

const missFrom = ['scale(0.5)', 'scaleX(0.05)', 'translateX(-12px)', 'scaleX(0.05)', 'scale(0.45)']
const missMotion = [0, 1, 2].flatMap((row) => missFrom.map((from, step) => {
  const start = 2 + row * 24 + step * 4
  const motion = row === 2 && step === 4 ? 'rotate(-12deg) scale(0.7)' : from
  return `@keyframes miss-${row}-${step} {
    0%, ${start}% { opacity: 0; transform: ${motion}; }
    ${start + 4}%, 80% { opacity: 1; transform: none; }
    94%, 100% { opacity: 0; transform: ${motion}; }
  }
  .recog-miss .recog-row:nth-child(${row + 1}) .recog-step:nth-child(${step + 1}) { animation-name: miss-${row}-${step}; }`
})).join('\n')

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
        />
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
        .recog-title { max-width: 16em; margin: 0 auto 28px; text-align: center; }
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
        .recog-diagram .recog-arrow { width: 32px; height: 12px; flex-basis: 32px; color: var(--text-secondary); }
        .recog-diagram .recog-node { width: 44px; height: 20px; flex-basis: 44px; }
        .recog-diagram .is-ok { color: var(--accent-success); }
        .recog-diagram .is-bad { color: var(--accent-divergence); }
        .recog-step, .recog-join { display: inline-flex; align-items: center; }
        .recog-step.is-draw { transform-origin: left center; }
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
          align-items: center;
          gap: 8px;
          font-size: 15px;
          line-height: 1.3;
          text-align: center;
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
        .recog-lane { display: flex; align-items: center; justify-content: center; gap: 10px; min-height: 44px; flex-wrap: wrap; }
        .recog-tag { color: var(--text-primary); font-weight: 650; }
        .recog-outcome {
          padding: 6px 10px;
          border: 1px solid var(--border-default);
          border-radius: 8px;
          background: var(--surface-base);
          color: var(--text-primary);
          font-size: 15px;
          font-weight: 650;
        }
        .recog-outcome.is-extra {
          border-style: dashed;
          border-color: var(--accent-divergence);
          color: var(--accent-divergence);
          background: var(--tint-divergence);
        }
        .recog-scatter {
          grid-template-columns: repeat(3, minmax(0, 1fr));
          justify-items: center;
          align-items: center;
          gap: 10px;
        }
        .recog-chip, .recog-origin {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          min-height: 36px;
          padding: 6px 10px;
          border-radius: 999px;
          font-size: 14px;
          font-weight: 650;
          text-align: center;
        }
        .recog-chip { border: 1px solid var(--border-strong); background: var(--surface-base); }
        .recog-origin {
          grid-column: 2;
          grid-row: 2;
          border: 1.5px dashed var(--accent-divergence);
          background: var(--tint-divergence);
          color: var(--text-primary);
        }
        .recog-scatter .recog-chip:nth-child(1) { grid-column: 1; grid-row: 1; }
        .recog-scatter .recog-chip:nth-child(2) { grid-column: 3; grid-row: 1; }
        .recog-scatter .recog-chip:nth-child(3) { grid-column: 1; grid-row: 2; }
        .recog-scatter .recog-chip:nth-child(5) { grid-column: 3; grid-row: 2; }
        .recog-scatter .recog-chip:nth-child(6) { grid-column: 2; grid-row: 3; }
        .recog-rules { gap: 12px; justify-items: center; }
        .recog-rule {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          width: min(100%, 280px);
          padding: 10px 12px;
          border: 1.5px solid var(--text-primary);
          border-radius: 8px;
        }
        .recog-version {
          padding: 4px 8px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 650;
        }
        .recog-version.is-old { background: var(--tint-divergence); color: var(--accent-divergence); }
        .recog-version.is-new { background: color-mix(in srgb, var(--accent-success) 16%, var(--surface-base)); color: var(--text-primary); }
        .recog-plain { margin: 0; line-height: 1.35; text-align: center; color: var(--text-secondary); }
        @media (prefers-reduced-motion: no-preference) {
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-card .recog-face {
            backface-visibility: hidden;
            visibility: visible;
            transition: transform 280ms var(--ease-in-out);
          }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-back { transform: rotateY(-180deg); }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-card[data-open='true'] .recog-front { transform: rotateY(180deg); }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-card[data-open='true'] .recog-back { transform: rotateY(0deg); }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-miss .recog-step,
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-manual .recog-part,
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-manual .recog-arrow,
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-disagree .recog-part,
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-disagree .recog-neq,
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-retry .recog-part,
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-rules .recog-part,
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-rules .recog-plain,
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-scatter .recog-part {
            animation-duration: 10s;
            animation-timing-function: linear;
            animation-iteration-count: infinite;
            animation-fill-mode: both;
          }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-manual .recog-box:first-child { animation-name: beat-pop; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-manual .recog-arrow { animation-name: beat-draw; transform-origin: center; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-manual .recog-box:last-child { animation-name: beat-late; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-disagree .recog-doc:first-child { animation-name: beat-pop; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-disagree .recog-neq { animation-name: beat-mid; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-disagree .recog-doc:last-child { animation-name: beat-late; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-retry .recog-lane:first-child { animation-name: beat-pop; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-retry .recog-lane:last-child { animation-name: beat-late; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-rules .recog-rule:first-child { animation-name: beat-pop; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-rules .recog-rule:last-child { animation-name: beat-mid; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-rules .recog-plain { animation-name: beat-late; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-scatter .recog-chip:nth-child(1) { animation-name: drift-nw; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-scatter .recog-chip:nth-child(2) { animation-name: drift-ne; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-scatter .recog-chip:nth-child(3) { animation-name: drift-sw; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-scatter .recog-origin { animation-name: beat-mid; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-scatter .recog-chip:nth-child(5) { animation-name: drift-se; }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .recog-scatter .recog-chip:nth-child(6) { animation-name: beat-late; }
          ${missMotion}
          @keyframes beat-pop { 0%, 4% { opacity: 0; transform: scale(0.86); } 14%, 82% { opacity: 1; transform: none; } 94%, 100% { opacity: 0; transform: scale(0.86); } }
          @keyframes beat-draw { 0%, 16% { opacity: 0; transform: scaleX(0.05); } 26%, 82% { opacity: 1; transform: none; } 94%, 100% { opacity: 0; transform: scaleX(0.05); } }
          @keyframes beat-mid { 0%, 28% { opacity: 0; transform: scale(0.8); } 38%, 82% { opacity: 1; transform: none; } 94%, 100% { opacity: 0; transform: scale(0.8); } }
          @keyframes beat-late { 0%, 42% { opacity: 0; transform: translateY(8px); } 52%, 82% { opacity: 1; transform: none; } 94%, 100% { opacity: 0; transform: translateY(8px); } }
          @keyframes drift-nw { 0%, 6% { opacity: 0; transform: translate(-10px, -8px); } 18%, 82% { opacity: 1; transform: none; } 94%, 100% { opacity: 0; transform: translate(-10px, -8px); } }
          @keyframes drift-ne { 0%, 14% { opacity: 0; transform: translate(10px, -8px); } 26%, 82% { opacity: 1; transform: none; } 94%, 100% { opacity: 0; transform: translate(10px, -8px); } }
          @keyframes drift-sw { 0%, 34% { opacity: 0; transform: translate(-10px, 8px); } 44%, 82% { opacity: 1; transform: none; } 94%, 100% { opacity: 0; transform: translate(-10px, 8px); } }
          @keyframes drift-se { 0%, 46% { opacity: 0; transform: translate(10px, 8px); } 56%, 82% { opacity: 1; transform: none; } 94%, 100% { opacity: 0; transform: translate(10px, 8px); } }
        }
        @media (prefers-reduced-motion: reduce) {
          #section-recognition, #section-recognition * { animation: none !important; transition: none !important; }
        }
        @media (max-width: 1100px) {
          .recog-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 680px) {
          .recog-grid { grid-template-columns: 1fr; grid-auto-rows: auto; }
          .recog-face { padding: 16px; }
          .recog-front h3, .recog-back-title { font-size: 20px; }
          .recog-front h3, .recog-body, .recog-back-title { text-align: center; }
          .recog-diagram-slot { min-height: 144px; }
          .recog-pair { grid-template-columns: 1fr; justify-items: center; }
          .recog-join { display: flex; transform: rotate(90deg); }
          .recog-box, .recog-doc { padding: 12px; max-width: 240px; }
          .recog-doc span { font-size: 20px; }
          .recog-lane { flex-direction: column; }
        }
      `}</style>
    </section>
  )
}
