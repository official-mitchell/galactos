/* 2026-12-09: v2 section 7. Diagnostic and optional sprint. No price, no "what we need" until the owner answers.
   The sprint uses a dashed outline so it does not read as a pricing tier. */
import { storySectionProps } from '../../content/sections'

const ROWS = [
  ['Question', 'Where does reported success differ from the outcome, and why?', 'Can we close the biggest gap and show it stays closed?'],
  ['You get', 'Contract, evidence map, findings, test plan', 'Smallest working control, runnable tests, handoff'],
  ['What changes', 'Nothing. We recommend.', 'Agreed code, reviewed and merged by your team'],
]

export function Engagement() {
  return (
    <section
      id="section-engagement"
      {...storySectionProps('section-engagement')}
      style={{ padding: '88px 0', borderTop: '1px solid var(--border-strong)' }}
    >
      <div className="container-editorial">
        <h2 className="text-display-lg" style={{ maxWidth: 720, marginBottom: 24 }}>
          One workflow. Diagnose it, then fix it if you choose.
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          <article style={{ border: '1px solid var(--border-strong)', borderRadius: 8, padding: 16 }}>
            <h3 className="text-body" style={{ marginTop: 0 }}>Reliability diagnostic</h3>
            {ROWS.map(([label, value]) => (
              <p key={label} className="text-body" style={{ margin: '0 0 12px' }}>
                <strong>{label}.</strong> {value}
              </p>
            ))}
          </article>
          <article style={{ border: '1px dashed var(--border-strong)', borderRadius: 8, padding: 16 }}>
            <h3 className="text-body" style={{ marginTop: 0 }}>Fix-it sprint (optional)</h3>
            {ROWS.map(([label, , value]) => (
              <p key={label} className="text-body" style={{ margin: '0 0 12px' }}>
                <strong>{label}.</strong> {value}
              </p>
            ))}
          </article>
        </div>
        <p className="text-body" style={{ marginTop: 24, maxWidth: 680 }}>
          You can take the findings and make the fixes yourselves.
        </p>
        <p className="text-body" style={{ maxWidth: 680 }}>
          We check whether limits on actions are enforced. This is not a security audit, ongoing monitoring or a new platform.
        </p>
      </div>
    </section>
  )
}
