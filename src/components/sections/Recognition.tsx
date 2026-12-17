/* 2026-12-17: Editorial six-signal grid with vector diagrams. Heading is the former eyebrow.
   The operations intro line is gone. Diagrams reflow by column count, not by shrinking.
   2026-12-09: MAX-1542 text comes from homeCopy.recognition.
   2026-12-09: v2 recognition. Six signals and a way out. No meter, no cycling cards, no 37% figure.
   2026-11-05: MAX-1022 rebuilt to galactos-mock-recognition.png. */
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
    <svg viewBox="0 0 36 16" aria-hidden="true">
      <rect x="1" y="1" width="34" height="14" rx="7" {...stroke} />
      <circle cx="12" cy="8" r="2" fill="currentColor" stroke="none" />
      <circle cx="24" cy="8" r="2" fill="currentColor" stroke="none" />
    </svg>
  )
}

function Arrow() {
  return <span className="recog-arrow" aria-hidden="true" />
}

function MissDiagram() {
  return (
    <div className="recog-diagram" aria-hidden="true">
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
    <div className="recog-diagram recog-pair" aria-hidden="true">
      <div className="recog-box">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3" {...stroke} /><path d="M12 4v2M12 18v2M4 12h2M18 12h2M6.5 6.5l1.4 1.4M16.1 16.1l1.4 1.4M17.5 6.5l-1.4 1.4M7.9 16.1l-1.4 1.4" {...stroke} /></svg>
        <span>Automated action</span>
      </div>
      <Arrow />
      <div className="recog-box">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3" {...stroke} /><path d="M6 19c1-3 3.2-4.5 6-4.5S17 16 18 19" {...stroke} /></svg>
        <span>Manual review</span>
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
      <span className="recog-swap" aria-hidden="true">↔</span>
      <div className="recog-doc is-bad-fill">
        <strong>Billing system</strong>
        <span>Still active</span>
      </div>
    </div>
  )
}

function RetryDiagram() {
  return (
    <div className="recog-diagram" aria-hidden="true">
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

function RulesDiagram() {
  return (
    <div className="recog-diagram recog-pair" aria-hidden="true">
      <div className="recog-doc">
        <strong>Workflow rule</strong>
        <span>Outdated</span>
      </div>
      <Arrow />
      <div className="recog-doc is-bad-fill">
        <strong>Business rule</strong>
        <span>Changed</span>
      </div>
    </div>
  )
}

function EvidenceDiagram() {
  return (
    <div className="recog-diagram" aria-hidden="true">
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

const diagrams = [MissDiagram, ManualDiagram, DisagreeDiagram, RetryDiagram, RulesDiagram, EvidenceDiagram]

export function Recognition() {
  return (
    <section id="section-recognition" {...storySectionProps('section-recognition')} style={{ padding: '88px 0' }}>
      <div className="container-editorial">
        <h2 className="text-display-lg recog-title">{text.label}</h2>
        <p className="recog-sub">{text.headline}</p>
        <ul className="recog-grid">
          {text.signals.map((signal, index) => {
            const Diagram = diagrams[index]
            return (
              <li key={signal}>
                <h3>{signal}</h3>
                <Diagram />
              </li>
            )
          })}
        </ul>
        <p className="recog-close">{text.notForYou}</p>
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
          min-height: 240px;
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
        }
        .recog-diagram { display: grid; gap: 10px; color: var(--text-primary); }
        .recog-row { display: flex; align-items: center; gap: 8px; min-height: 32px; }
        .recog-diagram svg { width: 28px; height: 28px; flex: 0 0 28px; }
        .recog-diagram .is-ok { color: var(--accent-success); }
        .recog-diagram .is-bad { color: var(--accent-divergence); }
        .recog-arrow {
          flex: 0 0 18px;
          height: 0;
          border-top: 1.5px solid var(--text-primary);
          position: relative;
        }
        .recog-arrow::after {
          content: "";
          position: absolute;
          right: -1px;
          top: -4px;
          border-top: 4px solid transparent;
          border-bottom: 4px solid transparent;
          border-left: 6px solid var(--text-primary);
        }
        .recog-legend, .recog-tag { font-size: 13px; color: var(--text-secondary); }
        .recog-legend { display: flex; flex-wrap: wrap; gap: 12px 16px; margin-top: 4px; }
        .recog-legend span { display: inline-flex; align-items: center; gap: 6px; }
        .recog-legend svg { width: 18px; height: 18px; flex-basis: 18px; }
        .is-bad-text { color: var(--accent-divergence); }
        .recog-pair { grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr); align-items: center; }
        .recog-box, .recog-doc {
          min-height: 88px;
          padding: 12px;
          border: 1.5px solid var(--text-primary);
          border-radius: 8px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 6px;
          font-size: 14px;
          line-height: 1.3;
        }
        .recog-box svg { width: 28px; height: 28px; }
        .recog-doc strong { font-size: 14px; font-weight: 650; }
        .recog-doc span { font-family: var(--font-display); font-size: 20px; font-weight: 650; }
        .is-ok-fill { background: color-mix(in srgb, var(--accent-success) 18%, var(--surface-raised)); border-color: var(--accent-success); }
        .is-bad-fill { background: var(--tint-divergence); border-color: var(--accent-divergence); }
        .is-bad-fill span, .is-bad-text { color: var(--accent-divergence); }
        .recog-swap { font-size: 22px; padding: 0 8px; }
        .recog-tag { flex: 0 0 9.5em; }
        .recog-split { display: grid; gap: 6px; }
        .recog-missing {
          padding: 8px 10px;
          border: 1.5px dashed var(--accent-divergence);
          border-radius: 8px;
          color: var(--accent-divergence);
          font-weight: 650;
          font-size: 14px;
        }
        .recog-close {
          margin: 22px 0 0;
          padding-top: 18px;
          border-top: 1px solid var(--border-default);
          max-width: 78ch;
          font-size: 16px;
          line-height: 1.5;
          color: var(--text-secondary);
        }
        @media (max-width: 1000px) {
          .recog-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
        }
        @media (max-width: 680px) {
          .recog-grid { grid-template-columns: 1fr; }
          .recog-grid h3 { font-size: 20px; }
          .recog-pair { grid-template-columns: 1fr; }
          .recog-pair .recog-arrow { display: none; }
          .recog-tag { flex-basis: auto; }
        }
      `}</style>
    </section>
  )
}
