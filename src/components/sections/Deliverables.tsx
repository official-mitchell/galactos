/* 2026-12-17: Check and X glyphs sit in the center of their circles.
   2026-12-17: The section is a midnight band. File icons share one column axis.
   Diagnostic Yes cells are checks. One word in each answer is strong.
   2026-12-17: Contract marks are green or red, the file rows enter one at a time, and the sample line is gone.
   2026-12-17: The sample is a plain-language contract, not YAML. The handoff link is gone.
   The section title is “What Your Engineers Receive.” File rows reveal once.
   2026-12-16: MAX-1573 removes the original output specimen cards. The sample and file table stay.
   2026-12-14: kept the illustrative handoff link and MAX-1553 deliverables_view.
   The event fires once when the section enters view. Highlights done_when, then not_proof, once in CSS.
   The file table stacks on phones.
   2026-12-09: MAX-1542 text comes from homeCopy.deliverables.
   2026-12-09: v2 section 4. Sample completion contract and the file table. */
import { useEffect, useRef, useState } from 'react'
import { trackContact } from '../../analytics/track'
import { homeCopy } from '../../content/copy'
import { storySectionProps } from '../../content/sections'
import { prefersReducedMotion } from '../../motion/reduced'

const text = homeCopy.deliverables

const fileIcons = ['contract', 'map', 'findings', 'cases', 'test', 'handoff'] as const

function FileGlyph({ name }: { name: (typeof fileIcons)[number] }) {
  const common = {
    width: 36,
    height: 36,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  }
  if (name === 'contract') {
    return (
      <svg {...common}>
        <path d="M6 3h9l4 4v14H6z" />
        <path d="M15 3v4h4" />
        <path d="M9 14.5 11.2 17 16 11" />
      </svg>
    )
  }
  if (name === 'map') {
    return (
      <svg {...common}>
        <circle cx="6" cy="7" r="2.2" />
        <circle cx="17" cy="8" r="2.2" />
        <circle cx="12" cy="17" r="2.2" />
        <path d="M8 8.2 15 8.6M7.6 9 10.6 15.2M15.4 10.2 13.2 15" />
      </svg>
    )
  }
  if (name === 'findings') {
    return (
      <svg {...common}>
        <path d="M8 3h8v18H8z" />
        <path d="M11 8h3M11 12h3" />
        <circle cx="12.5" cy="16.5" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    )
  }
  if (name === 'cases') {
    return (
      <svg {...common}>
        <path d="M8 7h11v12H8z" />
        <path d="M5 16V4h11" />
      </svg>
    )
  }
  if (name === 'test') {
    return (
      <svg {...common}>
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <path d="M10 9.5v5l4.5-2.5z" />
      </svg>
    )
  }
  return (
    <svg {...common}>
      <path d="M6 4h8l4 4v12H6z" />
      <path d="M14 4v4h4M8 14h5M15 14l2 2-2 2" />
    </svg>
  )
}

function Mark({ kind }: { kind: 'yes' | 'no' }) {
  return <i className={kind === 'yes' ? 'd-mark is-yes' : 'd-mark is-no'} aria-hidden="true" />
}

const ANSWER_WORD = ['done', 'proves', 'breaks', 'must', 'rerun', 'changed']

function AnswerLine({ text }: { text: string }) {
  const word = ANSWER_WORD.find((item) => text.includes(item))
  if (!word) return text
  const at = text.indexOf(word)
  return (
    <>
      {text.slice(0, at)}
      <strong>{word}</strong>
      {text.slice(at + word.length)}
    </>
  )
}

export function Deliverables() {
  const sectionRef = useRef<HTMLElement>(null)
  const [staged, setStaged] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        trackContact('deliverables_view')
        if (!prefersReducedMotion()) setStaged(true)
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="section-deliverables"
      {...storySectionProps('section-deliverables')}
      style={{ padding: '88px 0' }}
    >
      <div className="container-editorial d-wrap">
        <h2>{text.label}</h2>
        <p className="d-sub">{text.headline}</p>
        <figure className="d-contract">
          <div className="d-contract-grid">
            <div className="d-yes">
              <p className="d-kicker">{text.doneLead}</p>
              <ul>
                {text.done.map((item) => (
                  <li key={item}><Mark kind="yes" />{item}</li>
                ))}
              </ul>
              <p className="d-proof"><i className="d-source" aria-hidden="true" />{text.proof}</p>
            </div>
            <div className="d-no">
              <p className="d-kicker">{text.notProofLead}</p>
              <ul>
                {text.notProof.map((item) => (
                  <li key={item}><Mark kind="no" />{item}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="d-pending">{text.pending}</p>
        </figure>
        <h3 className="d-keep">{text.subhead}</h3>
        <table className={`file-table${staged ? ' is-staged' : ''}`}>
          <caption>{text.caption}</caption>
          <thead>
            <tr>
              {text.columns.map((heading, headingIndex) => (
                <th key={heading} scope="col" className={headingIndex === 0 ? 'd-file-col' : undefined}>
                  {headingIndex === 0 ? <span>{heading}</span> : heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {text.files.map((row, index) => (
              <tr key={row[0]} style={{ animationDelay: `${index * 320}ms` }}>
                <th scope="row">
                  <span className="d-num">{String(index + 1).padStart(2, '0')}</span>
                  <span className="d-file">
                    <FileGlyph name={fileIcons[index]} />
                    <code>{row[0]}</code>
                  </span>
                </th>
                {row.slice(1).map((cell, cellIndex) => (
                  <td key={`${row[0]}-${cellIndex}`} data-label={text.columns[cellIndex + 1]}>
                    {cellIndex === 0 ? <AnswerLine text={cell} /> : null}
                    {cellIndex === 1 && cell === 'Yes' ? (
                      <span className="d-check"><Mark kind="yes" /><span className="visually-hidden">Yes</span></span>
                    ) : null}
                    {cellIndex === 0 || (cellIndex === 1 && cell === 'Yes') ? null : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="d-objection">
          <h3>“{text.objectionTitle.slice(0, text.objectionTitle.indexOf('already'))}<em>already</em>{text.objectionTitle.slice(text.objectionTitle.indexOf('already') + 'already'.length)}”</h3>
          <p>{text.objectionBody}</p>
        </div>
      </div>
      <style>{`
        .d-wrap h2 {
          margin: 0 0 12px;
          max-width: 16em;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(40px, 4vw, 52px);
          line-height: 1.08;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        .d-sub {
          margin: 0 0 28px;
          max-width: 36em;
          font-size: 20px;
          line-height: 1.4;
          color: var(--text-secondary);
        }
        .d-contract {
          margin: 0 0 18px;
          max-width: 760px;
          padding: 22px 22px 18px;
          border: 1px solid var(--border-default);
          border-radius: 12px;
          background: var(--surface-raised);
        }
        .d-contract-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 22px 28px;
        }
        .d-kicker {
          margin: 0 0 10px;
          font-family: var(--font-display);
          font-size: 20px;
          font-weight: 650;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        .d-contract ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
        .d-contract li, .d-proof {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 0;
          font-size: 17px;
          line-height: 1.35;
        }
        #section-deliverables {
          background: hsl(207 46% 8%);
          color: hsl(40 24% 96%);
          box-shadow: inset 0 1px 0 hsl(207 18% 26%), inset 0 -1px 0 hsl(207 18% 26%);
        }
        #section-deliverables .d-wrap h2,
        #section-deliverables .d-keep,
        #section-deliverables .d-kicker,
        #section-deliverables .d-pending,
        #section-deliverables .file-table td,
        #section-deliverables .file-table tbody th,
        #section-deliverables .d-file,
        #section-deliverables .d-file code,
        #section-deliverables .d-objection h3 {
          color: hsl(40 24% 96%);
        }
        #section-deliverables .d-sub,
        #section-deliverables .file-table caption,
        #section-deliverables .file-table thead th,
        #section-deliverables .d-num,
        #section-deliverables .d-objection p,
        #section-deliverables .d-objection em {
          color: hsl(36 16% 80%);
        }
        #section-deliverables .d-contract {
          background: hsl(207 38% 13%);
          border-color: hsl(207 18% 30%);
        }
        #section-deliverables .file-table tbody tr { border-top-color: hsl(207 18% 30%); }
        #section-deliverables .d-yes { color: hsl(142 58% 74%); }
        #section-deliverables .d-yes .d-kicker { color: hsl(40 24% 96%); }
        #section-deliverables .d-no { color: hsl(0 82% 78%); }
        #section-deliverables .d-no .d-kicker { color: hsl(40 24% 96%); }
        #section-deliverables .d-mark.is-yes { background: hsl(142 64% 46%); }
        #section-deliverables .d-mark.is-yes::after {
          left: 50%;
          top: 50%;
          width: 8px;
          height: 4px;
          border: 0;
          border-left: 2px solid hsl(40 24% 96%);
          border-bottom: 2px solid hsl(40 24% 96%);
          transform: translate(-58%, -78%) rotate(-45deg);
        }
        #section-deliverables .d-mark.is-no { background: hsl(0 72% 58%); }
        #section-deliverables .d-mark.is-no::before,
        #section-deliverables .d-mark.is-no::after {
          left: 50%;
          top: 50%;
          width: 1.5px;
          height: 10px;
          background: hsl(40 24% 96%);
        }
        #section-deliverables .d-mark.is-no::before { transform: translate(-50%, -50%) rotate(45deg); }
        #section-deliverables .d-mark.is-no::after { transform: translate(-50%, -50%) rotate(-45deg); }
        .d-yes { color: color-mix(in srgb, var(--accent-success) 46%, var(--text-primary)); }
        .d-yes .d-kicker { color: var(--text-primary); }
        .d-proof { margin-top: 14px; }
        .d-source {
          width: 18px;
          height: 18px;
          flex: 0 0 18px;
          border: 1.5px solid currentColor;
          border-radius: 3px;
          position: relative;
        }
        .d-source::before {
          content: "";
          position: absolute;
          left: 3px;
          right: 3px;
          top: 5px;
          border-top: 1.5px solid currentColor;
          box-shadow: 0 4px 0 currentColor;
        }
        .d-no { color: hsl(0 72% 32%); }
        .dark .d-no { color: hsl(0 78% 74%); }
        .d-no .d-kicker { color: var(--text-primary); }
        .d-mark {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          flex: 0 0 18px;
          position: relative;
        }
        .d-mark.is-yes { background: var(--accent-success); }
        .d-mark.is-yes::after {
          content: "";
          position: absolute;
          left: 4px;
          top: 5px;
          width: 7px;
          height: 3px;
          border-left: 1.5px solid var(--on-accent);
          border-bottom: 1.5px solid var(--on-accent);
          transform: rotate(-45deg);
        }
        .d-mark.is-no { background: hsl(0 72% 42%); }
        .dark .d-mark.is-no { background: hsl(0 70% 58%); }
        .d-mark.is-no::before, .d-mark.is-no::after {
          content: "";
          position: absolute;
          left: 8px;
          top: 3px;
          width: 1.5px;
          height: 10px;
          background: var(--on-accent);
        }
        .d-mark.is-no::before { transform: rotate(45deg); }
        .d-mark.is-no::after { transform: rotate(-45deg); }
        .d-pending {
          margin: 18px 0 0;
          font-size: 17px;
          line-height: 1.45;
          color: var(--text-primary);
        }
        .d-keep {
          margin: 32px 0 8px;
          text-align: center;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(26px, 2.4vw, 32px);
          line-height: 1.2;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        .file-table { width: 100%; border-collapse: collapse; }
        .file-table caption {
          margin: 0 auto 18px;
          max-width: 36em;
          text-align: center;
          font-family: var(--font-body);
          font-size: 18px;
          font-weight: 400;
          line-height: 1.4;
          letter-spacing: 0;
          color: var(--text-secondary);
        }
        .file-table th, .file-table td {
          padding: 14px 16px 14px 0;
          text-align: left;
          vertical-align: middle;
          font-size: 16px;
          line-height: 1.35;
          color: var(--text-primary);
          font-weight: 400;
        }
        .file-table thead th {
          font-size: 13px;
          font-weight: 650;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          color: var(--text-secondary);
        }
        .file-table tbody tr { border-top: 1px solid var(--border-default); }
        .file-table tbody th,
        .file-table thead th.d-file-col {
          display: grid;
          grid-template-columns: 2.4em minmax(0, 1fr);
          align-items: center;
          column-gap: 28px;
          font-weight: 400;
        }
        .file-table thead th.d-file-col span { grid-column: 2; text-align: center; }
        .d-num {
          font-variant-numeric: tabular-nums;
          font-size: 14px;
          font-weight: 650;
          color: var(--text-secondary);
        }
        .d-file {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-self: stretch;
          width: 100%;
          min-width: 0;
          gap: 6px;
          color: var(--text-primary);
          text-align: center;
        }
        .d-file code {
          display: block;
          width: 100%;
          font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
          font-size: 14px;
          font-weight: 700;
          line-height: 1.3;
          text-align: center;
          overflow-wrap: anywhere;
          color: var(--text-primary);
        }
        .d-check { display: inline-flex; align-items: center; }
        .d-objection { margin-top: 40px; text-align: center; }
        .d-objection h3 {
          margin: 0 auto 10px;
          max-width: 16em;
          font-family: var(--font-display);
          font-weight: 650;
          font-size: clamp(32px, 2.85vw, 47px);
          text-wrap: balance;
          line-height: 1.2;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        .d-objection em { font-style: italic; font-weight: 400; color: var(--text-secondary); }
        .d-objection p {
          margin: 0 auto;
          max-width: 38em;
          font-size: 18px;
          line-height: 1.5;
          color: var(--text-secondary);
        }
        @media (prefers-reduced-motion: no-preference) {
          html:not([data-motion='reduced']):not([data-motion='final']) .file-table.is-staged tbody tr {
            animation: d-row 520ms cubic-bezier(0.22, 1, 0.36, 1) both;
          }
        }
        @keyframes d-row {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: none; }
        }
        @media (max-width: 720px) {
          .d-contract-grid { grid-template-columns: 1fr; }
          .file-table thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); }
          .file-table, .file-table tbody, .file-table tr, .file-table td { display: block; width: 100%; }
          .file-table tbody tr { padding: 14px 0 8px; }
          .file-table tbody th {
            display: grid;
            grid-template-columns: 2.4em minmax(0, 1fr);
            width: 100%;
            padding-bottom: 8px;
          }
          .file-table td { padding: 4px 0 8px; }
          .file-table td::before {
            content: attr(data-label);
            display: block;
            margin-bottom: 2px;
            font-size: 13px;
            font-weight: 650;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            color: var(--text-secondary);
          }
        }
      `}</style>
    </section>
  )
}
