/* 2026-12-09: MAX-1542 text comes from homeCopy.engagement.
   2026-12-09: v2 section 7. Diagnostic and optional sprint. No price, no "what we need" until the owner answers.
   The sprint uses a dashed outline so it does not read as a pricing tier. */
import { homeCopy } from '../../content/copy'
import { storySectionProps } from '../../content/sections'

const text = homeCopy.engagement

export function Engagement() {
  return (
    <section
      id="section-engagement"
      {...storySectionProps('section-engagement')}
      style={{ padding: '88px 0', borderTop: '1px solid var(--border-strong)' }}
    >
      <div className="container-editorial">
        <h2 className="text-display-lg" style={{ maxWidth: 720, marginBottom: 24 }}>
          {text.headline}
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          <article style={{ border: '1px solid var(--border-strong)', borderRadius: 8, padding: 16 }}>
            <h3 className="text-body" style={{ marginTop: 0 }}>{text.diagnosticTitle}</h3>
            {text.rows.map(([label, value]) => (
              <p key={label} className="text-body" style={{ margin: '0 0 12px' }}>
                <strong>{label}.</strong> {value}
              </p>
            ))}
          </article>
          <article style={{ border: '1px dashed var(--border-strong)', borderRadius: 8, padding: 16 }}>
            <h3 className="text-body" style={{ marginTop: 0 }}>{text.sprintTitle}</h3>
            {text.rows.map(([label, , value]) => (
              <p key={label} className="text-body" style={{ margin: '0 0 12px' }}>
                <strong>{label}.</strong> {value}
              </p>
            ))}
          </article>
        </div>
        <p className="text-body" style={{ marginTop: 24, maxWidth: 680 }}>
          {text.takeFindings}
        </p>
        <p className="text-body" style={{ maxWidth: 680 }}>
          {text.notAudit}
        </p>
        <p className="text-body" style={{ maxWidth: 680, marginTop: 24 }}>
          One consequential workflow. One defined business outcome. A bounded investigation
          from trigger to verified completion, focused on where reported execution diverges
          from the actual state and what to repair first.
        </p>
      </div>
    </section>
  )
}
