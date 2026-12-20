/* 2026-12-20: Engagement line icons draw when the offer cells enter view.
   2026-12-17: MAX-1590/MAX-1602 refine the two offers into ruled cells with a shared line-icon set.
   2026-12-17: MAX-1549 replaces the comparison rows with the two illustrated offers.
   The diagnostic does not change production code. The sprint stays optional.
   2026-12-09: MAX-1542 text comes from homeCopy.engagement.
   2026-12-09: v2 section 7. Diagnostic and optional sprint. No price, no "what we need" until the owner answers. */
import { homeCopy } from '../../content/copy'
import { storySectionProps } from '../../content/sections'
import { V3LineIcon } from '../V3LineIcon'

const text = homeCopy.engagement

const diagnosticIcons = ['completion-contract', 'evidence-map', 'findings', 'test-plan'] as const
const sprintIcons = ['working-control', 'runnable-tests'] as const

export function Engagement() {
  return (
    <section id="section-engagement" className="eng" {...storySectionProps('section-engagement')}>
      <div className="container-editorial">
        <h2>{text.headlineLead}<br />{' '}{text.headlineClose}</h2>
        <div className="eng-panels">
          <article>
            <h3>{text.diagnosticTitle}</h3>
            <p className="eng-ask">{text.diagnosticAsk}</p>
            <div className="eng-items">
              {text.diagnostic.map(([title, body], index) => (
                <figure key={title}>
                  <V3LineIcon name={diagnosticIcons[index]} size={52} />
                  <figcaption>
                    <strong>{title}</strong>
                    <span>{body}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <p className="eng-foot">{text.diagnosticFoot}</p>
          </article>
          <article>
            <h3>{text.sprintTitle}</h3>
            <p className="eng-ask">{text.sprintAsk}</p>
            <div className="eng-items">
              {text.sprint.map(([title, body], index) => (
                <figure key={title}>
                  <V3LineIcon name={sprintIcons[index]} size={52} />
                  <figcaption>
                    <strong>{title}</strong>
                    <span>{body}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <figure className="eng-handoff">
              <V3LineIcon name="engineering-handoff" size={52} />
              <figcaption>
                <strong>{text.handoffTitle}</strong>
                <span>{text.handoffBody}</span>
              </figcaption>
            </figure>
            <p className="eng-foot">{text.sprintFoot}</p>
          </article>
        </div>
      </div>
      <style>{`
        .eng { padding: 88px 0; border-top: 1px solid var(--border-strong); }
        .eng h2 {
          margin: 0 auto 32px;
          max-width: 18em;
          text-align: center;
          font-family: var(--font-display);
          font-size: clamp(36px, 4vw, 56px);
          font-weight: 650;
          letter-spacing: -0.03em;
          line-height: 1.05;
        }
        .eng-panels { display: grid; gap: 18px; align-items: stretch; }
        .eng article {
          display: flex;
          flex-direction: column;
          min-width: 0;
          border: 1px solid var(--border-strong);
          border-radius: 12px;
          overflow: clip;
          background: var(--surface-raised);
        }
        .eng h3 {
          margin: 0;
          padding: 16px 20px;
          font-family: var(--font-display);
          font-size: clamp(26px, 2.4vw, 34px);
          font-weight: 650;
          letter-spacing: -0.02em;
        }
        .eng-ask {
          margin: 0;
          padding: 12px 20px;
          border-block-start: 1px solid var(--border-default);
          color: var(--text-secondary);
          font-size: 16px;
          line-height: 1.4;
        }
        .eng-items { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); flex: 1; }
        .eng figure {
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 8px;
          margin: 0;
          min-width: 0;
          padding: 16px;
          border-block-start: 1px solid var(--border-default);
          text-align: center;
        }
        .eng-items figure:nth-child(even) { border-inline-start: 1px solid var(--border-default); }
        .eng figcaption { display: grid; gap: 4px; }
        .eng figcaption strong { font-size: 16px; }
        .eng figcaption span { color: var(--text-secondary); font-size: 15px; line-height: 1.4; }
        .eng-handoff > * { max-width: 26ch; margin-inline: auto; }
        .eng-foot {
          margin: 0;
          padding: 12px 20px;
          border-top: 1px solid var(--border-default);
          background: color-mix(in srgb, var(--text-primary) 6%, var(--surface-raised));
          text-align: center;
          font-size: 15px;
          font-weight: 400;
        }
        @media (min-width: 1000px) {
          .eng-panels { grid-template-columns: 1fr 1fr; row-gap: 0; }
          .eng article {
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-template-rows: subgrid;
            grid-row: span 5;
          }
          .eng-items { display: contents; }
          .eng article > :not(.eng-items) { grid-column: 1 / -1; }
        }
        @media (max-width: 640px) {
          .eng h2 { font-size: clamp(22px, 7.2vw, 36px); }
        }
        @media (max-width: 359px) {
          .eng-items { grid-template-columns: 1fr; }
          .eng-items figure:nth-child(even) { border-inline-start: 0; }
        }
      `}</style>
    </section>
  )
}
