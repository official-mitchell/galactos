/* 2026-12-09: v2 section 2. Reported and Actually for the illustrative refund case.
   Pending is neither green nor orange. */
import { caseFile, type CaseResult } from '../../content/caseFile'
import { storySectionProps } from '../../content/sections'
import { SeamAnchor } from '../shell/SeamAnchor'

const MARK: Record<CaseResult, { word: string; color: string }> = {
  confirmed: { word: 'Confirmed', color: 'var(--accent-success)' },
  pending: { word: 'Pending', color: 'var(--text-muted)' },
  failed: { word: 'Failed', color: 'var(--accent-divergence)' },
  wrong: { word: 'Wrong', color: 'var(--accent-divergence)' },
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
        <h2 className="text-display-lg" style={{ maxWidth: 720, marginBottom: 12 }}>
          Every step passed. The subscription is still active.
        </h2>
        <p className="text-body" style={{ marginBottom: 28 }}>
          A customer asks to cancel and get a refund. <em>Illustrative case.</em>
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 280 }}>
            <caption className="text-label" style={{ textAlign: 'left', marginBottom: 8 }}>
              Reported result and actual result for each step
            </caption>
            <thead>
              <tr>
                {['Step', 'Reported', 'Actually'].map((heading) => (
                  <th key={heading} className="text-label" style={{ textAlign: 'left', padding: '8px 12px 8px 0' }}>
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {caseFile.steps.map((step) => {
                const mark = MARK[step.result]
                return (
                  <tr key={step.id} style={{ borderTop: '1px solid var(--border-default)' }}>
                    <th scope="row" className="text-body" style={{ textAlign: 'left', fontWeight: 600, padding: '14px 12px 14px 0' }}>
                      {step.step}
                    </th>
                    <td className="text-body" style={{ padding: '14px 12px 14px 0' }}>
                      <span aria-hidden="true" style={{ color: 'var(--accent-success)' }}>● </span>
                      {step.reported}
                    </td>
                    <td className="text-body" style={{ padding: '14px 0' }}>
                      <span aria-hidden="true" style={{ color: mark.color }}>{mark.word === 'Pending' ? '… ' : mark.word === 'Confirmed' ? '● ' : '× '}</span>
                      {step.actual}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p className="text-body" style={{ marginTop: 24, maxWidth: 640 }}>
          Every report is green, and none checks what the customer asked for. Done means billing shows the subscription canceled and the refund succeeded. Until then, the case is pending.
        </p>
      </div>
      <SeamAnchor id="hero-s2" end role="node" />
    </section>
  )
}
