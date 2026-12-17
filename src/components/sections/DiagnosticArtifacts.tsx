/* 2026-12-17: MAX-1581 keeps the desktop gap to the invitation within the shared spacing limit.
   2026-12-17: Sample diagnostic record under Engagement. Live text, not a screenshot.
   The three new plates are refund record, closed ticket, and repair plan.
   Request, policy, refund call, cancel call, and help desk reuse the case drawings.
   The still-active subscription reuses the method drawing. */
import { homeCopy } from '../../content/copy'
import { storySectionProps } from '../../content/sections'

const text = homeCopy.artifacts

const quietArt = [
  { src: '/art/case/request-read.png', width: 143, height: 149 },
  { src: '/art/case/policy-check.png', width: 126, height: 149 },
] as const

const reportedArt = [
  { src: '/art/case/refund-call.png', width: 167, height: 132 },
  { src: '/art/case/cancel-call.png', width: 142, height: 138 },
  { src: '/art/case/help-desk.png', width: 187, height: 122 },
] as const

const recordArt = [
  { src: '/art/artifacts/01-refund-record.png', width: 128, height: 81, tone: 'pending' },
  { src: '/art/method/subscription-active.png', width: 272, height: 209, tone: 'active' },
  { src: '/art/artifacts/02-closed-support-ticket.png', width: 137, height: 85, tone: 'closed' },
] as const

const evidenceIcon = ['record', 'ledger', 'schedule'] as const

function AudienceList({ names }: { names: readonly string[] }) {
  return (
    <ul className="art-chips">
      {names.map((name) => (
        <li key={name} data-audience={name}>{name}</li>
      ))}
    </ul>
  )
}

function EvidenceMark({ kind }: { kind: (typeof evidenceIcon)[number] }) {
  if (kind === 'record') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <ellipse cx="12" cy="7" rx="6" ry="2.4" />
        <path d="M6 7v8c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4V7" />
        <path d="M6 11c0 1.3 2.7 2.4 6 2.4s6-1.1 6-2.4" />
      </svg>
    )
  }
  if (kind === 'ledger') {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="5" y="4" width="14" height="16" rx="2" />
        <path d="M8 9h8M8 13h8M8 17h5" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <rect x="4" y="6" width="16" height="14" rx="2" />
      <path d="M8 4v4M16 4v4M4 11h16" />
    </svg>
  )
}

export function DiagnosticArtifacts() {
  const chain = [
    ...text.mapQuiet.map((title, index) => ({ kind: 'step' as const, title, detail: '', art: quietArt[index] })),
    ...text.mapReported.map(([title, detail], index) => ({
      kind: 'pair' as const,
      title,
      detail,
      art: reportedArt[index],
      record: text.mapRecords[index],
      recordArt: recordArt[index],
    })),
  ]

  return (
    <section id="section-artifacts" className="art" {...storySectionProps('section-artifacts')}>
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
                          <EvidenceMark kind={evidenceIcon[index]} />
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
                  {text.verify.map((item) => <li key={item}>{item}</li>)}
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
                {chain.map((item) => item.kind === 'step' ? (
                  <li key={item.title} className="art-step" data-step={item.title}>
                    <figure>
                      <img src={item.art.src} alt="" width={item.art.width} height={item.art.height} />
                      <figcaption><strong>{item.title}</strong></figcaption>
                    </figure>
                  </li>
                ) : (
                  <li key={item.title} className="art-pair" data-step={item.title}>
                    <figure>
                      <img src={item.art.src} alt="" width={item.art.width} height={item.art.height} />
                      <figcaption>
                        <strong>{item.title}</strong>
                        <span>{item.detail}</span>
                      </figcaption>
                    </figure>
                    <figure className={`art-record art-record--${item.recordArt.tone}`}>
                      <img src={item.recordArt.src} alt="" width={item.recordArt.width} height={item.recordArt.height} />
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
            <div className="art-sheet">
              <p className="art-kicker">{text.registerLabel}</p>
              <h4>{text.registerName}</h4>
              <div className="art-split">
                <img src="/art/method/subscription-active.png" alt="" width={272} height={209} />
                <dl>
                  <div>
                    <dt>State</dt>
                    <dd>{text.registerExpected}</dd>
                    <dd className="art-observed">{text.registerObserved}</dd>
                  </div>
                  {text.registerRows.map(([label, value]) => (
                    <div key={label}>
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
                <img src="/art/artifacts/03-repair-regression-plan.png" alt="" width={204} height={193} />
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
        .art-chips { display: flex; flex-wrap: wrap; gap: 8px; margin: 0 0 14px; padding: 0; list-style: none; }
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
        .art-evidence svg { width: 22px; height: 22px; flex: 0 0 auto; fill: none; stroke: currentColor; stroke-width: 1.6; }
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
        .art-verify li { position: relative; padding-left: 18px; font-size: 14px; line-height: 1.4; }
        .art-verify li + li { margin-top: 4px; }
        .art-verify li::before {
          content: "";
          position: absolute;
          left: 0;
          top: 0.45em;
          width: 8px;
          height: 5px;
          border-left: 1.6px solid var(--accent-success);
          border-bottom: 1.6px solid var(--accent-success);
          transform: rotate(-45deg);
        }
        .art-chain { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
        .art-step figure, .art-pair > figure:first-child { margin: 0; text-align: center; }
        .art-chain img {
          width: auto;
          max-width: 92px;
          height: auto;
          max-height: 78px;
          margin: 0 auto;
          display: block;
          object-fit: contain;
        }
        .art-chain figcaption { display: grid; gap: 2px; margin-top: 6px; font-size: 13px; line-height: 1.3; }
        .art-chain figcaption span { color: var(--text-secondary); }
        .art-record {
          margin: 8px 0 0;
          padding: 8px;
          border-radius: 10px;
          text-align: center;
          border: 1px solid var(--border-default);
        }
        .art-record img { max-width: 120px; max-height: 88px; }
        .art-record figcaption { font-weight: 650; }
        .art-record--pending { background: color-mix(in srgb, var(--accent-divergence) 10%, var(--surface-raised)); }
        .art-record--active {
          background: color-mix(in srgb, var(--accent-divergence) 22%, var(--surface-raised));
          border-color: color-mix(in srgb, var(--accent-divergence) 45%, var(--border-default));
        }
        .art-record--closed { background: color-mix(in srgb, var(--accent-success) 16%, var(--surface-raised)); }
        .art-caveat { margin: 12px 0 0; font-size: 14px; line-height: 1.4; color: var(--text-secondary); }
        .art-split { display: grid; gap: 12px; align-items: center; }
        .art-split > img {
          width: min(100%, 220px);
          height: auto;
          margin: 0 auto;
          display: block;
          border-radius: 12px;
          background: hsl(30 33% 95%);
        }
        .dark .art-split > img { background: hsl(210 24% 16%); }
        .art dl { margin: 0; }
        .art dl div { display: grid; grid-template-columns: minmax(108px, 38%) 1fr; gap: 6px 10px; padding: 8px 0; border-top: 1px solid var(--border-default); }
        .art dt { font-size: 14px; font-weight: 650; }
        .art dd { margin: 0; font-size: 14px; line-height: 1.35; }
        .art-observed { color: color-mix(in srgb, var(--accent-divergence) 72%, var(--text-primary)); font-weight: 650; }
        .art-note { margin: 18px 0 0; max-width: 68ch; color: var(--text-secondary); font-size: 15px; line-height: 1.45; }
        @media (min-width: 720px) {
          .art-split { grid-template-columns: 180px minmax(0, 1fr); }
          .art-split > img { margin: 0; }
        }
        @media (min-width: 1100px) {
          .art-grid { grid-template-columns: 1fr 1fr; }
          .art-chain {
            grid-template-columns: repeat(5, minmax(0, 1fr));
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
            top: 28px;
            right: -8px;
            border-top: 5px solid transparent;
            border-bottom: 5px solid transparent;
            border-left: 7px solid var(--text-primary);
          }
          .art-pair[data-step='Help Desk'] > figure:first-child::after { display: none; }
          .art-record { position: relative; }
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
