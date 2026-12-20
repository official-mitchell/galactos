/* 2026-12-20: The evidence map advances row by row, and the divergence rows fade in.
   2026-12-18: Strengthen the contrast of the observed divergence text.
   2026-12-17: MAX-1602 animates the workflow steps on entry; records stay static.
   2026-12-17: MAX-1581 keeps the desktop gap to the invitation within the shared spacing limit. */
import { useEffect, useRef } from 'react'
import { homeCopy } from '../../content/copy'
import { storySectionProps } from '../../content/sections'
import { prefersReducedMotion } from '../../motion/reduced'
import { V3LineIcon } from '../V3LineIcon'

const text = homeCopy.artifacts

const quietIcons = ['request-read', 'policy-check'] as const
const reportedIcons = ['refund-call', 'cancel-call', 'help-desk'] as const

const recordArt = [
  { icon: 'payment-ledger', tone: 'pending' },
  { icon: 'subscription-record', tone: 'active' },
  { icon: 'closed-ticket', tone: 'closed' },
] as const

const evidenceIcons = ['system-record', 'payment-ledger', 'billing-schedule'] as const

function AudienceList({ names }: { names: readonly string[] }) {
  return (
    <div className="art-audience">
      <span aria-hidden="true">Audience</span>
      <ul className="art-chips" aria-label="Audience">
        {names.map((name) => (
          <li key={name} data-audience={name}>{name}</li>
        ))}
      </ul>
    </div>
  )
}

export function DiagnosticArtifacts() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return
    const sheets = [...root.querySelectorAll<HTMLElement>('.art-sheet--map, .art-sheet--divergence')]
    for (const sheet of sheets) sheet.classList.add('is-pending')
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-drawn')
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.28 })
    for (const sheet of sheets) observer.observe(sheet)
    return () => observer.disconnect()
  }, [])

  const chain = [
    ...text.mapQuiet.map((title, index) => ({ kind: 'step' as const, title, icon: quietIcons[index] })),
    ...text.mapReported.map(([title, detail], index) => ({
      kind: 'pair' as const,
      title,
      detail,
      icon: reportedIcons[index],
      record: text.mapRecords[index],
      recordArt: recordArt[index],
    })),
  ]

  return (
    <section ref={rootRef} id="section-artifacts" className="art" {...storySectionProps('section-artifacts')}>
      <div className="container-editorial">
        <h2>{text.headline}</h2>
        <div className="art-grid">
          <article>
            <h3>{text.contractTitle}</h3>
            <p>{text.contractBody}</p>
            <AudienceList names={text.contractAudiences} />
            <div className="art-sheet">
              <p className="art-kicker">{text.contractKind}</p>
              <h4>{text.contractSample}</h4>
              <table>
                <thead>
                  <tr>
                    {text.contractColumns.map((column) => <th key={column} scope="col">{column}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {text.contractRows.map(([postcondition, evidence], index) => (
                    <tr key={evidence}>
                      <td>{postcondition}</td>
                      <td>
                        <span className="art-evidence">
                          <V3LineIcon name={evidenceIcons[index]} size={22} animate={false} />
                          {evidence}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="art-verify">
                <strong>{text.verifyTitle}</strong>
                <ul>
                  {text.verify.map((item) => (
                    <li key={item}><V3LineIcon name="confirmed" size={16} animate={false} />{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </article>

          <article>
            <h3>{text.mapTitle}</h3>
            <p>{text.mapBody}</p>
            <AudienceList names={text.mapAudiences} />
            <div className="art-sheet art-sheet--map">
              <ol className="art-chain">
                {chain.map((item, index) => item.kind === 'step' ? (
                  <li key={item.title} className="art-step" data-step={item.title} style={{ ['--row' as string]: index }}>
                    <figure>
                      <V3LineIcon name={item.icon} size={38} />
                      <figcaption><strong>{item.title}</strong></figcaption>
                    </figure>
                  </li>
                ) : (
                  <li key={item.title} className="art-pair" data-step={item.title} style={{ ['--row' as string]: index }}>
                    <figure>
                      <V3LineIcon name={item.icon} size={38} />
                      <figcaption>
                        <strong>{item.title}</strong>
                        <span>{item.detail}</span>
                      </figcaption>
                    </figure>
                    <figure className={`art-record art-record--${item.recordArt.tone}`}>
                      <V3LineIcon name={item.recordArt.icon} size={30} animate={false} />
                      <figcaption>{item.record}</figcaption>
                    </figure>
                  </li>
                ))}
              </ol>
              <p className="art-caveat">{text.mapCaveat}</p>
            </div>
          </article>

          <article>
            <h3>{text.registerTitle}</h3>
            <p>{text.registerBody}</p>
            <AudienceList names={text.registerAudiences} />
            <div className="art-sheet art-sheet--divergence">
              <p className="art-kicker">{text.registerLabel}</p>
              <h4>{text.registerName}</h4>
              <div className="art-split">
                <V3LineIcon name="subscription-record" size={56} animate={false} />
                <dl>
                  <div style={{ ['--row' as string]: 0 }}>
                    <dt>State</dt>
                    <dd>{text.registerExpected}</dd>
                    <dd className="art-observed">{text.registerObserved}</dd>
                  </div>
                  {text.registerRows.map(([label, value], index) => (
                    <div key={label} style={{ ['--row' as string]: index + 1 }}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </article>

          <article>
            <h3>{text.planTitle}</h3>
            <p>{text.planBody}</p>
            <AudienceList names={text.planAudiences} />
            <div className="art-sheet">
              <p className="art-kicker">{text.planLabel}</p>
              <h4>{text.planName}</h4>
              <div className="art-split">
                <V3LineIcon name="test-plan" size={56} animate={false} />
                <dl>
                  {text.planRows.map(([label, value]) => (
                    <div key={label}>
                      <dt>{label}</dt>
                      <dd>{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </article>
        </div>
        <p className="art-note">{text.note}</p>
      </div>
      <style>{`
        .art { padding: 88px 0; background: var(--surface-base); color: var(--text-primary); }
        @media (min-width: 1280px) {
          #section-artifacts:has(+ #section-cta) { padding-bottom: 56px; }
        }
        .art h2 {
          margin: 0 0 28px;
          max-width: 16em;
          font-family: var(--font-display);
          font-size: clamp(36px, 4vw, 52px);
          font-weight: 650;
          letter-spacing: -0.03em;
          line-height: 1.05;
          text-wrap: balance;
        }
        .art-grid { display: grid; gap: 18px; }
        .art article {
          min-width: 0;
          padding: 22px 20px 18px;
          border: 1px solid var(--border-default);
          border-radius: 16px;
          background: var(--surface-raised);
        }
        .art h3 {
          margin: 0 0 8px;
          font-family: var(--font-display);
          font-size: clamp(26px, 2.2vw, 32px);
          font-weight: 650;
          letter-spacing: -0.02em;
          line-height: 1.15;
        }
        .art article > p { margin: 0 0 12px; color: var(--text-secondary); font-size: 15px; line-height: 1.45; }
        .art-audience { display: flex; flex-wrap: wrap; gap: 8px; align-items: baseline; margin-bottom: 14px; }
        .art-audience > span { color: var(--text-secondary); font-size: 13px; }
        .art-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 0; padding: 0; list-style: none; }
        .art-chips li {
          padding: 4px 10px;
          border-radius: 999px;
          font-size: 13px;
          font-weight: 600;
          line-height: 1.3;
        }
        .art-chips li[data-audience='Product'] { background: hsl(255 42% 93%); color: hsl(255 32% 32%); }
        .art-chips li[data-audience='Engineering'] { background: hsl(214 72% 93%); color: hsl(214 48% 28%); }
        .art-chips li[data-audience='Operations'] { background: hsl(142 42% 90%); color: hsl(146 42% 22%); }
        .art-chips li[data-audience='Risk'] { background: hsl(28 78% 91%); color: hsl(22 58% 28%); }
        .art-chips li[data-audience='Technical Leadership'] { background: hsl(198 48% 91%); color: hsl(200 42% 24%); }
        .dark .art-chips li[data-audience='Product'] { background: hsl(255 24% 24%); color: hsl(255 60% 88%); }
        .dark .art-chips li[data-audience='Engineering'] { background: hsl(214 32% 22%); color: hsl(214 80% 88%); }
        .dark .art-chips li[data-audience='Operations'] { background: hsl(146 24% 18%); color: hsl(142 50% 82%); }
        .dark .art-chips li[data-audience='Risk'] { background: hsl(22 32% 20%); color: hsl(28 80% 86%); }
        .dark .art-chips li[data-audience='Technical Leadership'] { background: hsl(198 28% 18%); color: hsl(198 60% 86%); }
        .art-sheet {
          padding: 14px;
          border: 1px solid var(--border-default);
          border-radius: 12px;
          background: color-mix(in srgb, var(--surface-base) 72%, var(--surface-raised));
        }
        .art-kicker { margin: 0; font-size: 13px; color: var(--text-secondary); }
        .art-sheet h4 {
          margin: 2px 0 12px;
          font-family: var(--font-display);
          font-size: 22px;
          font-weight: 650;
          letter-spacing: -0.02em;
          line-height: 1.2;
        }
        .art table { width: 100%; border-collapse: collapse; font-size: 14px; line-height: 1.35; table-layout: fixed; }
        .art th, .art td { padding: 8px 10px; border: 1px solid var(--border-default); text-align: left; vertical-align: middle; overflow-wrap: anywhere; }
        .art th { background: color-mix(in srgb, var(--accent-info) 12%, var(--surface-raised)); font-weight: 650; }
        .art-evidence { display: flex; align-items: center; gap: 8px; }
        .art-verify {
          display: grid;
          grid-template-columns: minmax(120px, 34%) 1fr;
          gap: 8px 16px;
          margin-top: 10px;
          padding: 10px 12px;
          border-radius: 10px;
          background: color-mix(in srgb, var(--accent-info) 8%, var(--surface-raised));
        }
        .art-verify strong { font-size: 14px; }
        .art-verify ul { margin: 0; padding: 0; list-style: none; }
        .art-verify li { display: flex; align-items: baseline; gap: 4px; font-size: 14px; line-height: 1.4; }
        .art-verify li svg { align-self: flex-start; color: var(--accent-success); }
        .art-verify li + li { margin-top: 4px; }
        .art-chain { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; position: relative; }
        .art-chain::before {
          content: "";
          position: absolute;
          left: 50%;
          top: 18px;
          bottom: 18px;
          border-left: 1.5px solid color-mix(in srgb, var(--accent-info) 55%, var(--border-default));
          transform: translateX(-50%);
        }
        .art-chain > li { position: relative; z-index: 1; }
        .art-chain figure { background: color-mix(in srgb, var(--surface-base) 72%, var(--surface-raised)); }
        @media (prefers-reduced-motion: no-preference) {
          html.js:not([data-motion='reduced']):not([data-motion='final']) .art-sheet--map.is-pending:not(.is-drawn) .art-chain > li {
            opacity: 0;
            transform: translateY(8px);
          }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .art-sheet--divergence.is-pending:not(.is-drawn) dl > div {
            opacity: 0;
          }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .art-sheet--map.is-drawn .art-chain > li {
            animation: art-row-in 480ms ease-out both;
            animation-delay: calc(var(--row, 0) * 160ms);
          }
          html.js:not([data-motion='reduced']):not([data-motion='final']) .art-sheet--divergence.is-drawn dl > div {
            animation: art-row-fade 420ms ease-out both;
            animation-delay: calc(var(--row, 0) * 120ms);
          }
        }
        @keyframes art-row-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: none; }
        }
        @keyframes art-row-fade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .art-step figure, .art-pair > figure:first-child { margin: 0; text-align: center; }
        .art-chain svg { margin-inline: auto; }
        .art-chain figcaption { display: grid; gap: 2px; margin-top: 6px; font-size: 13px; line-height: 1.3; }
        .art-chain figcaption span { color: var(--text-secondary); }
        .art-record {
          margin: 8px 0 0;
          padding: 8px;
          border-radius: 10px;
          text-align: center;
          border: 1px solid var(--border-default);
        }
        .art-record figcaption { font-weight: 650; overflow-wrap: anywhere; }
        .art-record--pending { background: color-mix(in srgb, var(--accent-divergence) 10%, var(--surface-raised)); }
        .art-record--active {
          background: color-mix(in srgb, var(--accent-divergence) 22%, var(--surface-raised));
          border-color: color-mix(in srgb, var(--accent-divergence) 45%, var(--border-default));
        }
        .art-record--closed { background: color-mix(in srgb, var(--accent-success) 16%, var(--surface-raised)); }
        .art-caveat { margin: 12px 0 0; font-size: 14px; line-height: 1.4; color: var(--text-secondary); }
        .art-split { display: grid; gap: 12px; align-items: center; }
        .art-split > svg { margin-inline: auto; }
        .art dl { margin: 0; }
        .art dl div { display: grid; grid-template-columns: minmax(108px, 38%) 1fr; gap: 6px 10px; padding: 8px 0; border-top: 1px solid var(--border-default); }
        .art dt { font-size: 14px; font-weight: 650; }
        .art dd { grid-column: 2; margin: 0; font-size: 14px; line-height: 1.35; }
        .art-observed { color: color-mix(in srgb, var(--accent-divergence) 62%, var(--text-primary)); font-weight: 650; }
        .art-note { margin: 18px 0 0; max-width: 68ch; color: var(--text-secondary); font-size: 15px; line-height: 1.45; }
        @media (max-width: 359px) {
          .art article { padding-inline: 14px; }
          .art-sheet { padding: 10px; }
          .art th, .art td { padding-inline: 6px; }
          .art-evidence { gap: 4px; }
          .art-evidence svg { width: 16px; height: 16px; }
          .art-verify { grid-template-columns: minmax(0, 1fr); }
        }
        @media (min-width: 720px) {
          .art-split { grid-template-columns: 72px minmax(0, 1fr); }
        }
        @media (min-width: 1100px) {
          .art-grid { grid-template-columns: 1fr 1fr; }
          .art-chain::before { display: none; }
          .art-chain {
            grid-template-columns: repeat(2, minmax(0, 0.85fr)) repeat(3, minmax(0, 1.1fr));
            grid-template-areas:
              "request policy refund cancel help"
              ". . refundR cancelR helpR";
            column-gap: 8px;
            row-gap: 14px;
          }
          .art-step[data-step='Request Read'] { grid-area: request; }
          .art-step[data-step='Policy Check'] { grid-area: policy; }
          .art-pair[data-step='Refund Call'] { grid-area: refund; display: contents; }
          .art-pair[data-step='Cancel Call'] { grid-area: cancel; display: contents; }
          .art-pair[data-step='Help Desk'] { grid-area: help; display: contents; }
          .art-pair[data-step='Refund Call'] > figure:first-child { grid-area: refund; }
          .art-pair[data-step='Cancel Call'] > figure:first-child { grid-area: cancel; }
          .art-pair[data-step='Help Desk'] > figure:first-child { grid-area: help; }
          .art-pair[data-step='Refund Call'] .art-record { grid-area: refundR; margin: 0; }
          .art-pair[data-step='Cancel Call'] .art-record { grid-area: cancelR; margin: 0; }
          .art-pair[data-step='Help Desk'] .art-record { grid-area: helpR; margin: 0; }
          .art-step figure, .art-pair > figure:first-child { position: relative; }
          .art-step figure::after, .art-pair > figure:first-child::after {
            content: "";
            position: absolute;
            top: 15px;
            right: -8px;
            border-top: 5px solid transparent;
            border-bottom: 5px solid transparent;
            border-left: 7px solid var(--text-primary);
          }
          .art-pair[data-step='Help Desk'] > figure:first-child::after { display: none; }
          .art-record { position: relative; padding-inline: 4px; }
          .art-record::before {
            content: "";
            position: absolute;
            left: 50%;
            top: -14px;
            height: 14px;
            border-left: 1.5px solid color-mix(in srgb, var(--text-primary) 55%, transparent);
          }
        }
      `}</style>
    </section>
  )
}
