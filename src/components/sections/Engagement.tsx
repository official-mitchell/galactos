/* 2026-12-17: MAX-1549 replaces the comparison rows with the two illustrated offers.
   The diagnostic does not change production code. The sprint stays optional.
   2026-12-09: MAX-1542 text comes from homeCopy.engagement.
   2026-12-09: v2 section 7. Diagnostic and optional sprint. No price, no "what we need" until the owner answers. */
import { homeCopy } from '../../content/copy'
import { storySectionProps } from '../../content/sections'

const text = homeCopy.engagement

const diagnosticArt = [
  { src: '/art/engagement/completion-contract.png', width: 279, height: 218 },
  { src: '/art/engagement/evidence-map.png', width: 295, height: 206 },
  { src: '/art/engagement/findings.png', width: 279, height: 205 },
  { src: '/art/engagement/test-plan.png', width: 288, height: 206 },
] as const

const sprintArt = [
  { src: '/art/engagement/working-control.png', width: 297, height: 210 },
  { src: '/art/engagement/runnable-tests.png', width: 312, height: 209 },
] as const

export function Engagement() {
  return (
    <section id="section-engagement" className="eng" {...storySectionProps('section-engagement')}>
      <div className="container-editorial">
        <h2>{text.headline}</h2>
        <div className="eng-panels">
          <article>
            <h3>{text.diagnosticTitle}</h3>
            <p className="eng-ask">{text.diagnosticAsk}</p>
            <div className="eng-items">
              {text.diagnostic.map(([title, body], index) => (
                <figure key={title}>
                  <img src={diagnosticArt[index].src} alt="" width={diagnosticArt[index].width} height={diagnosticArt[index].height} />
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
                  <img src={sprintArt[index].src} alt="" width={sprintArt[index].width} height={sprintArt[index].height} />
                  <figcaption>
                    <strong>{title}</strong>
                    <span>{body}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
            <figure className="eng-handoff">
              <img src="/art/engagement/engineering-handoff.png" alt="" width={558} height={206} />
              <figcaption>
                <strong>{text.handoffTitle}</strong>
                <span>{text.handoffBody}</span>
              </figcaption>
            </figure>
            <p className="eng-foot">{text.sprintFoot}</p>
          </article>
        </div>
        <p className="eng-decide">{text.decide}</p>
        <p className="eng-own">{text.takeFindings}</p>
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
          padding: 22px 18px 14px;
          border: 1px solid var(--border-strong);
          border-radius: 18px;
          background: var(--surface-raised);
        }
        .eng h3 {
          margin: 0 0 6px;
          font-family: var(--font-display);
          font-size: clamp(26px, 2.4vw, 34px);
          font-weight: 650;
          letter-spacing: -0.02em;
        }
        .eng-ask { margin: 0 0 16px; color: var(--text-secondary); font-size: 16px; line-height: 1.4; }
        .eng-items { display: grid; grid-template-columns: 1fr 1fr; gap: 16px 14px; }
        .eng figure { margin: 0; min-width: 0; text-align: center; }
        .eng img {
          width: 100%;
          height: auto;
          display: block;
          background: hsl(30 40% 94%);
          border-radius: 12px;
        }
        .eng figcaption { display: grid; gap: 4px; margin-top: 8px; }
        .eng figcaption strong { font-size: 16px; }
        .eng figcaption span { color: var(--text-secondary); font-size: 15px; line-height: 1.4; }
        .eng-handoff { max-width: 460px; margin: 18px auto 0; }
        .eng-foot {
          margin: 16px 0 0;
          padding-top: 12px;
          border-top: 1px solid var(--border-default);
          text-align: center;
          font-size: 15px;
          font-weight: 650;
        }
        .eng-decide {
          margin: 28px 0 6px;
          text-align: center;
          font-family: var(--font-display);
          font-size: clamp(28px, 3vw, 40px);
          font-weight: 650;
          letter-spacing: -0.02em;
        }
        .eng-own { margin: 0; text-align: center; color: var(--text-secondary); font-size: 18px; }
        @media (min-width: 1000px) {
          .eng-panels { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 640px) {
          .eng-items { grid-template-columns: 1fr; }
        }
      `}</style>
    </section>
  )
}
