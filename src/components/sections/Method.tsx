/* 2026-12-17: MAX-1548 midnight exhibit. Seven station images, HTML for the outcome words.
   The execution-chain PNG is not rendered, because it repeats those stations and their labels.
   Step choice is a radio group. Replay still restarts the one-shot marker.
   2026-12-11: the step marker runs once in CSS. Replay is wired by the lazy PageTrace chunk. A link opens the longer method page.
   2026-12-09: MAX-1542 text comes from homeCopy.method.
   2026-12-09: v2 section 6. Six steps visible at rest. One citation, the τ-bench note.
   2026-11-05: MAX-1025 replay control, s9_view, method_replay. */
import { Evidence } from '../Evidence'
import { homeCopy } from '../../content/copy'
import { evidenceById } from '../../content/evidence'
import { storySectionProps } from '../../content/sections'

const text = homeCopy.method
const note = evidenceById.E1

const stations = [
  { src: '/art/method/request.png', name: 'Request', width: 167, height: 157, status: 'Customer intent understood.', tone: 'yes' },
  { src: '/art/method/policy.png', name: 'Policy', width: 168, height: 157, status: 'Refund eligibility confirmed.', tone: 'yes' },
  { src: '/art/method/payments-api.png', name: 'Payments (API)', width: 172, height: 157, status: 'API returned 200.', tone: 'open' },
  { src: '/art/method/billing.png', name: 'Billing', width: 164, height: 157, status: 'Cancellation job accepted.', tone: 'open' },
  { src: '/art/method/help-desk.png', name: 'Help desk', width: 165, height: 157, status: 'Support ticket closed.', tone: 'yes' },
] as const

export function Method() {
  return (
    <section id="section-method" className="method-exhibit" {...storySectionProps('section-method')}>
      <div className="container-editorial">
        <h2>{text.headline}</h2>
        <div className="method-board">
          <div className="method-rail">
            <ol>
              {text.steps.map(([title, body], index) => (
                <li key={title}>
                  <label>
                    <input type="radio" name="method-step" defaultChecked={index === 3} />
                    <strong>{index + 1}. {title}</strong>
                    <span>{body}</span>
                  </label>
                </li>
              ))}
            </ol>
            <div id="method-marker" className="method-marker" aria-hidden="true" />
            <button type="button" className="btn-tertiary" data-replay="#method-marker">
              Replay the steps
            </button>
          </div>
          <div className="method-visual" aria-label="Illustrative refund reading">
            <div className="method-requirement">
              <img src="/art/method/contract.png" alt="" width={254} height={164} />
              <div>
                <h3>Completion requirement</h3>
                <p><i className="method-x" aria-hidden="true" /> Subscription canceled.</p>
                <p><i className="method-x" aria-hidden="true" /> Refund settled.</p>
              </div>
            </div>
            <h3>Execution evidence</h3>
            <div className="method-chain">
              {stations.map((station) => (
                <figure key={station.name} className="method-station">
                  <img src={station.src} alt="" width={station.width} height={station.height} />
                  <figcaption>
                    <span className="visually-hidden">{station.name}. </span>
                    <i className={`method-mark is-${station.tone}`} aria-hidden="true" />
                    {station.status}
                  </figcaption>
                </figure>
              ))}
            </div>
            <h3>Observed divergence</h3>
            <div className="method-observed">
              <img src="/art/method/subscription-active.png" alt="" width={272} height={209} />
              <div>
                <p className="method-name">Subscription</p>
                <p className="method-still">Still active.</p>
                <p><span>Next charge</span> <b>Still scheduled.</b></p>
                <p><span>Refund</span> <b>Pending settlement.</b></p>
              </div>
            </div>
            <p className="method-cause">Cause not determined yet.</p>
          </div>
        </div>
        <p className="method-close">{text.closing}</p>
        <p className="method-more">
          <a href="/method">Other domains, divergence types, and verification levels</a>
        </p>
        <Evidence id="E1" kind={note.kind} label={note.label} href={note.href} />
      </div>
      <style>{`
        .method-exhibit {
          background: hsl(207 46% 8%);
          color: hsl(40 24% 96%);
          padding: 88px 0;
        }
        .method-exhibit h2 {
          max-width: 16ch;
          margin: 0 0 28px;
          padding-left: 4px;
          font-family: var(--font-display);
          font-size: clamp(40px, 4.4vw, 64px);
          font-weight: 650;
          letter-spacing: -0.03em;
          line-height: 1.02;
          color: hsl(40 24% 96%);
        }
        .method-board {
          display: grid;
          gap: 22px;
        }
        .method-rail ol {
          list-style: none;
          margin: 0 0 16px;
          padding: 0;
          display: grid;
          gap: 4px;
        }
        .method-rail label {
          display: grid;
          gap: 2px;
          padding: 10px 14px 10px 16px;
          border-radius: 10px;
          cursor: pointer;
        }
        .method-rail input {
          position: absolute;
          width: 1px;
          height: 1px;
          margin: -1px;
          overflow: hidden;
          clip: rect(0 0 0 0);
        }
        .method-rail label:has(input:checked) {
          background: color-mix(in srgb, hsl(40 24% 96%) 8%, transparent);
          box-shadow: inset 3px 0 0 hsl(24 92% 58%);
        }
        .method-rail label:focus-within {
          outline: 2px solid var(--focus-ring);
          outline-offset: 2px;
        }
        .method-rail strong {
          font-size: 16px;
          font-weight: 700;
        }
        .method-rail span {
          font-size: 14px;
          line-height: 1.4;
          color: hsl(40 14% 78%);
        }
        .method-exhibit .method-marker {
          background: hsl(24 92% 58%);
          margin-bottom: 12px;
        }
        .method-exhibit .btn-tertiary {
          color: hsl(40 24% 96%);
          border-color: color-mix(in srgb, hsl(40 24% 96%) 35%, transparent);
        }
        .method-visual {
          border: 1px solid color-mix(in srgb, hsl(40 24% 96%) 18%, transparent);
          border-radius: 18px;
          background: hsl(207 52% 10%);
          padding: 22px 18px 16px;
        }
        .method-visual h3 {
          margin: 0 0 12px;
          font-family: var(--font-display);
          font-size: 22px;
          font-weight: 650;
          letter-spacing: -0.02em;
        }
        .method-requirement {
          display: grid;
          grid-template-columns: minmax(120px, 180px) minmax(0, 1fr);
          gap: 16px;
          align-items: center;
          padding-bottom: 16px;
          margin-bottom: 16px;
          border-bottom: 1px solid color-mix(in srgb, hsl(40 24% 96%) 16%, transparent);
        }
        .method-requirement img,
        .method-station img,
        .method-observed img {
          width: 100%;
          height: auto;
          display: block;
        }
        .method-requirement p,
        .method-station figcaption,
        .method-observed p {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 0 0 6px;
          font-size: 15px;
          line-height: 1.35;
        }
        .method-x, .method-mark {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          flex: none;
          position: relative;
        }
        .method-x { background: hsl(16 78% 52%); }
        .method-x::before, .method-x::after {
          content: "";
          position: absolute;
          left: 50%;
          top: 50%;
          width: 1.5px;
          height: 8px;
          background: hsl(40 24% 96%);
        }
        .method-x::before { transform: translate(-50%, -50%) rotate(45deg); }
        .method-x::after { transform: translate(-50%, -50%) rotate(-45deg); }
        .method-mark.is-yes { background: hsl(142 58% 42%); }
        .method-mark.is-yes::after {
          content: "";
          position: absolute;
          left: 50%;
          top: 46%;
          width: 7px;
          height: 3px;
          border-left: 1.5px solid hsl(40 24% 96%);
          border-bottom: 1.5px solid hsl(40 24% 96%);
          transform: translate(-58%, -78%) rotate(-45deg);
        }
        .method-mark.is-open {
          background: transparent;
          border: 1.5px solid color-mix(in srgb, hsl(40 24% 96%) 70%, transparent);
        }
        .method-chain {
          display: grid;
          grid-template-columns: repeat(5, minmax(0, 1fr));
          gap: 10px;
          margin-bottom: 18px;
        }
        .method-station { margin: 0; min-width: 0; position: relative; }
        .method-station:not(:last-child)::after {
          content: "";
          position: absolute;
          top: 28%;
          right: -8px;
          width: 8px;
          height: 8px;
          border-top: 1.5px solid hsl(40 18% 78%);
          border-right: 1.5px solid hsl(40 18% 78%);
          transform: rotate(45deg);
        }
        .method-station figcaption {
          align-items: flex-start;
          color: hsl(40 14% 82%);
          font-size: 13px;
        }
        .method-station figcaption .is-yes + span, .method-observed b { color: hsl(40 24% 96%); }
        .method-observed {
          display: grid;
          grid-template-columns: minmax(140px, 220px) minmax(0, 1fr);
          gap: 18px;
          align-items: center;
        }
        .method-name { font-weight: 650; font-size: 18px; }
        .method-still {
          font-family: var(--font-display);
          font-size: clamp(32px, 3vw, 44px);
          font-weight: 650;
          letter-spacing: -0.03em;
          line-height: 1.05;
          color: hsl(24 92% 62%);
        }
        .method-observed span { color: hsl(40 14% 78%); }
        .method-cause {
          margin: 8px 0 0;
          text-align: right;
          font-size: 14px;
          font-style: italic;
          color: hsl(40 14% 78%);
        }
        .method-close, .method-more { max-width: 68ch; margin: 18px 0 0; color: hsl(40 14% 82%); }
        .method-more a, .method-exhibit .evidence-footnote, .method-exhibit .evidence-footnote__link, .method-exhibit .text-diagram-system, .method-exhibit .text-meta {
          color: hsl(40 18% 84%);
        }
        .method-exhibit .evidence-footnote__rule { border-top-color: color-mix(in srgb, hsl(40 24% 96%) 28%, transparent); }
        @media (min-width: 1000px) {
          .method-board { grid-template-columns: minmax(260px, 0.78fr) minmax(0, 1.35fr); gap: 28px; align-items: start; }
        }
        @media (max-width: 760px) {
          .method-chain { grid-template-columns: 1fr; max-width: 240px; }
          .method-station:not(:last-child)::after {
            top: auto;
            right: auto;
            bottom: -8px;
            left: 46%;
            transform: rotate(135deg);
          }
          .method-requirement, .method-observed { grid-template-columns: 1fr; }
          .method-cause { text-align: left; }
        }
      `}</style>
    </section>
  )
}
