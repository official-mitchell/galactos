/* 2026-12-17: Workflow execution track and a separate business-outcome band.
   Refund and cancel stay acknowledged, not completed. No table, no replay.
   2026-12-16: Numeral first, icon beside the header, short action then observed outcome.
   The illustrative eyebrow is gone. Divergence lines share the hero tint.
   2026-12-16: MAX-1570 review. Each refund step names the actor and the result. */
import { caseFile } from '../../content/caseFile'
import { homeCopy } from '../../content/copy'
import { storySectionProps } from '../../content/sections'
import { SeamAnchor } from '../shell/SeamAnchor'

const text = homeCopy.case

const TRACK: Record<string, { caption: string; state: 'reported' | 'acknowledged'; word: string }> = {
  'request-read': { caption: 'Customer intent understood.', state: 'reported', word: 'Confirmed' },
  'policy-check': { caption: 'Refund eligibility confirmed.', state: 'reported', word: 'Confirmed' },
  'refund-call': { caption: 'API returned 200.', state: 'acknowledged', word: 'Acknowledged, not settled' },
  'cancel-call': { caption: 'Cancellation job accepted.', state: 'acknowledged', word: 'Accepted, not applied' },
  'help-desk': { caption: 'Support ticket closed.', state: 'reported', word: 'Reported success' },
}

function titleCase(value: string) {
  return value.replace(/\b\w/g, (letter) => letter.toUpperCase())
}

export function CaseSection() {
  return (
    <section
      id="section-case"
      className="seam-host"
      {...storySectionProps('section-case')}
      style={{ padding: '88px 0', position: 'relative' }}
    >
      <div className="container-editorial">
        <h2 className="text-display-lg" style={{ maxWidth: 760, marginBottom: 28 }}>
          {text.headline}
        </h2>
        <p className="visually-hidden">{text.caption}</p>
        <div className="case-board">
          <h3 className="case-band">Workflow Execution</h3>
          <ol className="case-track" aria-label={text.caption}>
            {caseFile.steps.map((step) => {
              const item = TRACK[step.id]
              return (
                <li key={step.id} className={`case-node is-${item.state}`}>
                  <span className="case-mark" aria-hidden="true">{item.state === 'reported' ? '✓' : ''}</span>
                  <span className="visually-hidden">{item.word}. </span>
                  <span className="case-node-name">{titleCase(step.step)}</span>
                  <span className="case-node-caption">{item.caption}</span>
                </li>
              )
            })}
          </ol>
          <h3 className="case-band">Business Outcome</h3>
          <div className="case-outcomes">
            <div>
              <p className="case-kicker">Refund</p>
              <p className="case-outcome-title">Pending settlement.</p>
            </div>
            <div className="case-outcome-alert">
              <p className="case-kicker">Subscription</p>
              <p className="case-outcome-line"><span aria-hidden="true">× </span>Still active.</p>
            </div>
            <div className="case-outcome-alert">
              <p className="case-kicker">Next charge</p>
              <p className="case-outcome-line"><span aria-hidden="true">× </span>Still scheduled.</p>
            </div>
          </div>
          <p className="case-unresolved">Ticket closed. Customer request unresolved.</p>
        </div>
      </div>
      <SeamAnchor id="hero-s2" end role="node" />
    </section>
  )
}
