/* 2026-12-17: The cancel-and-refund case follows the illustrated mock.
   Workflow steps stay on the left. The business outcome is the right-hand column.
   Illustrations are the supplied PNGs, not a screenshot of the mock.
   2026-12-17: Workflow execution track and a separate business-outcome band.
   Refund and cancel stay acknowledged, not completed. No table, no replay.
   2026-12-16: Numeral first, icon beside the header, short action then observed outcome.
   The illustrative eyebrow is gone. Divergence lines share the hero tint.
   2026-12-16: MAX-1570 review. Each refund step names the actor and the result. */
import { homeCopy } from '../../content/copy'
import { storySectionProps } from '../../content/sections'
import { SeamAnchor } from '../shell/SeamAnchor'

const text = homeCopy.case

const STEPS = [
  {
    id: 'request-read',
    title: 'Request Read',
    caption: 'Customer intent understood.',
    src: '/art/case/request-read.png',
    alt: 'An envelope with a letter, for the request that was read.',
    settled: true,
    width: 143,
    height: 149,
  },
  {
    id: 'policy-check',
    title: 'Policy Check',
    caption: 'Refund eligibility confirmed.',
    src: '/art/case/policy-check.png',
    alt: 'A policy book with a balance scale.',
    settled: true,
    width: 126,
    height: 149,
  },
  {
    id: 'refund-call',
    title: 'Refund Call',
    caption: 'API returned 200.',
    src: '/art/case/refund-call.png',
    alt: 'A server stack labeled API, for the refund call.',
    settled: false,
    width: 167,
    height: 132,
  },
  {
    id: 'cancel-call',
    title: 'Cancel Call',
    caption: 'Cancellation job accepted.',
    src: '/art/case/cancel-call.png',
    alt: 'A calendar, for the cancellation job.',
    settled: false,
    width: 142,
    height: 138,
  },
  {
    id: 'help-desk',
    title: 'Help Desk',
    caption: 'Support ticket closed.',
    src: '/art/case/help-desk.png',
    alt: 'A support ticket with a headset.',
    settled: true,
    width: 187,
    height: 122,
  },
] as const

export function CaseSection() {
  return (
    <section
      id="section-case"
      className="seam-host"
      {...storySectionProps('section-case')}
    >
      <div className="container-editorial refund-wrap">
        <h2>{text.headline}</h2>
        <p className="visually-hidden">{text.caption}</p>
        <div className="refund-board">
          <div>
            <h3>Workflow Execution</h3>
            <ol>
              {STEPS.map((step) => (
                <li key={step.id}>
                  <img src={step.src} alt={step.alt} width={step.width} height={step.height} />
                  <span className={step.settled ? 'refund-mark is-done' : 'refund-mark'} aria-hidden="true" />
                  <span className="visually-hidden">{step.settled ? 'Confirmed. ' : 'Not settled. '}</span>
                  <span className="refund-copy">
                    <strong>{step.title}</strong>
                    <span>{step.caption}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <div className="refund-outcomes">
            <h3 className="visually-hidden">Business outcome</h3>
            <article>
              <img src="/art/case/refund.png" alt="A stack of coins, for the refund." width={161} height={134} />
              <div>
                <strong>Refund</strong>
                <span>Pending settlement.</span>
              </div>
            </article>
            <article className="is-open">
              <img src="/art/case/subscription.png" alt="A browser window, for the subscription record." width={197} height={189} />
              <div>
                <span className="refund-badge">Subscription</span>
                <p>Still active.</p>
                <span className="refund-next"><b>Next charge</b> Still scheduled.</span>
              </div>
            </article>
            <article>
              <img src="/art/case/support.png" alt="A support headset." width={132} height={125} />
              <div>
                <strong>Support system</strong>
                <span><i className="refund-mark is-done" aria-hidden="true" /> Ticket closed.</span>
              </div>
            </article>
          </div>
        </div>
      </div>
      <SeamAnchor id="hero-s2" end role="node" />
      <style>{`
        #section-case { padding: 88px 0; position: relative; }
        .refund-wrap h2 {
          max-width: 16em;
          margin: 0 0 28px;
          font-family: var(--font-display);
          font-weight: 700;
          font-size: clamp(40px, 4vw, 56px);
          line-height: 1.08;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        .refund-board {
          display: grid;
          gap: 20px;
          padding: 28px 24px;
          border-radius: 20px;
          background: color-mix(in srgb, var(--surface-raised) 72%, var(--surface-base));
        }
        .refund-board h3 {
          margin: 0 0 18px;
          font-family: var(--font-display);
          font-size: 28px;
          font-weight: 650;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        .refund-board ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 18px; }
        .refund-board li {
          display: grid;
          grid-template-columns: 84px 28px minmax(0, 1fr);
          gap: 14px;
          align-items: center;
        }
        .refund-board img { width: 84px; height: 72px; object-fit: contain; }
        .refund-mark {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          border: 2px solid var(--text-muted);
          background: var(--surface-base);
          position: relative;
          justify-self: center;
        }
        .refund-board li { position: relative; }
        .refund-board li:not(:last-child) .refund-mark::before {
          content: "";
          position: absolute;
          left: 9px;
          top: 22px;
          width: 2px;
          height: 46px;
          background: var(--border-strong);
        }
        .refund-mark.is-done { border: 0; background: var(--accent-success); }
        .refund-mark.is-done::after {
          content: "";
          position: absolute;
          left: 6px;
          top: 7px;
          width: 8px;
          height: 4px;
          border-left: 2px solid var(--on-accent);
          border-bottom: 2px solid var(--on-accent);
          transform: rotate(-45deg);
        }
        .refund-copy { display: grid; gap: 2px; }
        .refund-copy strong, .refund-outcomes strong {
          font-family: var(--font-display);
          font-size: 22px;
          font-weight: 650;
          letter-spacing: -0.02em;
          color: var(--text-primary);
        }
        .refund-copy span, .refund-outcomes article span { font-size: 16px; line-height: 1.35; color: var(--text-secondary); }
        .refund-outcomes { display: grid; gap: 14px; align-content: start; }
        .refund-outcomes article {
          display: grid;
          grid-template-columns: 96px minmax(0, 1fr);
          gap: 16px;
          align-items: center;
          padding: 16px 18px;
          border-radius: 16px;
          background: var(--surface-base);
        }
        .refund-outcomes img { width: 96px; height: 84px; }
        .refund-outcomes article div { display: grid; gap: 4px; }
        .refund-outcomes article.is-open {
          background: var(--tint-divergence);
          align-items: center;
        }
        .refund-badge {
          justify-self: start;
          padding: 4px 10px;
          border-radius: 8px;
          background: var(--accent-divergence);
          color: var(--on-accent);
          font-size: 14px;
          font-weight: 700;
        }
        .refund-outcomes .is-open p {
          margin: 0;
          font-family: var(--font-display);
          font-size: clamp(32px, 3vw, 44px);
          font-weight: 650;
          letter-spacing: -0.03em;
          line-height: 1.05;
          color: color-mix(in srgb, var(--accent-divergence) 78%, var(--text-primary));
        }
        .refund-next { color: var(--text-primary) !important; font-size: 16px; }
        .refund-next b { display: block; font-size: 18px; }
        .refund-outcomes article span .refund-mark { display: inline-block; width: 18px; height: 18px; margin-right: 6px; vertical-align: -3px; }
        .refund-outcomes article span .refund-mark::before { display: none; }
        @media (min-width: 1000px) {
          .refund-board { grid-template-columns: minmax(0, 1.05fr) minmax(280px, 0.95fr); gap: 28px; padding: 32px; }
        }
        @media (max-width: 700px) {
          .refund-board li { grid-template-columns: 64px 24px minmax(0, 1fr); gap: 10px; }
          .refund-board img, .refund-outcomes img { width: 64px; height: 56px; }
          .refund-outcomes article { grid-template-columns: 72px minmax(0, 1fr); }
          .refund-copy strong { font-size: 18px; }
        }
      `}</style>
    </section>
  )
}
