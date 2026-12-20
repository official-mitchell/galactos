/* 2026-12-20: On a phone the file table keeps three columns and hides the Answers label.
   2026-12-18: Pair diagnostic checks and crosses with visible Yes and No labels.
   2026-12-17: MAX-1582 keeps one headline, captions the file table below its rows, and archives the contract.
   2026-12-17: Check and X glyphs sit in the center of their circles.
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
        <h2>{text.headline}</h2>
        <table role="table" className={`file-table${staged ? ' is-staged' : ''}`}>
          <caption>{text.caption}</caption>
          <thead>
            <tr>
              {text.columns.map((heading, headingIndex) => (
                <th
                  key={heading}
                  scope="col"
                  className={headingIndex === 0 ? 'd-file-col' : headingIndex === 1 ? 'd-answers-col' : undefined}
                >
                  {headingIndex === 0 ? <span>{heading}</span> : heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {text.files.map((row, index) => (
              <tr key={row[0]} style={{ animationDelay: `${index * 320}ms` }}>
                <th scope="row">
                  <span className="d-rowhead">
                    <span className="d-num">{String(index + 1).padStart(2, '0')}</span>
                    <span className="d-file">
                      <FileGlyph name={fileIcons[index]} />
                      <code>{row[0]}</code>
                    </span>
                    <span className="d-answer"><AnswerLine text={row[1]} /></span>
                  </span>
                </th>
                {row.slice(1).map((cell, cellIndex) => {
                  const binaryDiagnostic = cellIndex === 1 && (cell === 'Yes' || cell === 'No')
                  return (
                    <td
                      key={`${row[0]}-${cellIndex}`}
                      className={cellIndex === 0 ? 'd-answers' : undefined}
                      data-label={text.columns[cellIndex + 1]}
                    >
                      {cellIndex === 0 ? <AnswerLine text={cell} /> : binaryDiagnostic ? (
                        <span className="d-status">
                          <svg
                            className={cell === 'Yes' ? 'd-mark is-included' : 'd-mark'}
                            viewBox="0 0 18 18"
                            aria-hidden="true"
                          >
                            <path d={cell === 'Yes' ? 'M5 9l2.5 2.5L13 6' : 'M6 6l6 6m0-6-6 6'} />
                          </svg>
                          <span>{cell}</span>
                        </span>
                      ) : cell}
                    </td>
                  )
                })}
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
          margin: 0 0 24px;
          max-width: 16em;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(40px, 4vw, 52px);
          line-height: 1.08;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        #section-deliverables {
          background: hsl(207 46% 8%);
          color: hsl(40 24% 96%);
          box-shadow: inset 0 1px 0 hsl(207 18% 26%), inset 0 -1px 0 hsl(207 18% 26%);
        }
        #section-deliverables .d-wrap h2,
        #section-deliverables .file-table td,
        #section-deliverables .file-table tbody th,
        #section-deliverables .d-file,
        #section-deliverables .d-file code,
        #section-deliverables .d-objection h3 {
          color: hsl(40 24% 96%);
        }
        #section-deliverables .file-table caption,
        #section-deliverables .file-table thead th,
        #section-deliverables .file-table td::before,
        #section-deliverables .d-num,
        #section-deliverables .d-objection p,
        #section-deliverables .d-objection em {
          color: hsl(36 16% 80%);
        }
        #section-deliverables .file-table tbody tr { border-top-color: hsl(207 18% 30%); }
        #section-deliverables .d-mark {
          width: 18px;
          height: 18px;
          border-radius: 50%;
          flex: 0 0 18px;
          box-sizing: border-box;
          border: 1px solid currentColor;
          color: hsl(36 16% 80%);
          fill: none;
          stroke: currentColor;
          stroke-width: 1.8;
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        #section-deliverables .d-mark.is-included {
          background: hsl(142 64% 46%);
          border-color: transparent;
          color: hsl(207 46% 8%);
        }
        .file-table { width: 100%; border-collapse: collapse; }
        .file-table caption {
          caption-side: bottom;
          padding-top: 18px;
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
          font-weight: 400;
        }
        .file-table thead th.d-file-col {
          display: grid;
          grid-template-columns: 2.4em minmax(0, 1fr);
          column-gap: 28px;
        }
        .d-rowhead {
          display: grid;
          grid-template-columns: 2.4em minmax(0, 1fr);
          align-items: center;
          column-gap: 28px;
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
        .d-status { display: inline-flex; align-items: center; gap: var(--space-2); }
        .d-answer { display: none; }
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
          .file-table { table-layout: fixed; }
          .file-table caption { display: table-caption; }
          .file-table thead { display: table-header-group; position: static; width: auto; height: auto; overflow: visible; clip: auto; }
          .file-table tbody { display: table-row-group; }
          .file-table tr { display: table-row; }
          .file-table th, .file-table td { display: table-cell; width: auto; padding: 12px 8px 12px 0; vertical-align: middle; }
          .file-table td::before { content: none; }
          .file-table .d-answers-col,
          .file-table td.d-answers { display: none; }
          .file-table thead th.d-file-col,
          .file-table tbody th {
            display: table-cell;
            width: 58%;
          }
          .d-rowhead {
            grid-template-columns: 1.6em minmax(0, 1fr);
            column-gap: 8px;
          }
          .file-table thead th:nth-child(3),
          .file-table thead th:nth-child(4),
          .file-table td:nth-child(2),
          .file-table td:nth-child(3) { width: 24%; text-align: center; padding-right: 0; }
          .file-table thead th.d-file-col,
          .file-table tbody th { width: 52%; }
          .d-file { align-items: flex-start; text-align: left; }
          .d-file svg { width: 28px; height: 28px; }
          .d-file code { text-align: left; font-size: 12px; }
          .d-answer {
            display: block;
            grid-column: 2;
            margin-top: 4px;
            font-size: 13px;
            line-height: 1.35;
            color: hsl(36 16% 80%);
          }
          .d-status { justify-content: center; }
        }
      `}</style>
    </section>
  )
}
