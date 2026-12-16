/* 2026-12-16: MAX-1573 removes the half-ported refund strip under the case table.
   2026-12-11: Reported fills top to bottom, pauses, then Actually appears. Replay is wired by the lazy PageTrace chunk.
   2026-12-09: MAX-1542 text comes from homeCopy.case.
   2026-12-09: v2 section 2. Reported and Actually for the illustrative refund case.
   Pending is neither green nor orange. */
import { caseFile, type CaseResult } from '../../content/caseFile'
import { homeCopy } from '../../content/copy'
import { storySectionProps } from '../../content/sections'
import { SeamAnchor } from '../shell/SeamAnchor'

const text = homeCopy.case

const MARK: Record<CaseResult, { word: string; color: string }> = {
  confirmed: { word: text.marks.confirmed, color: 'var(--accent-success)' },
  pending: { word: text.marks.pending, color: 'var(--text-muted)' },
  failed: { word: text.marks.failed, color: 'var(--accent-divergence)' },
  wrong: { word: text.marks.wrong, color: 'var(--accent-divergence)' },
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
          {text.headline}
        </h2>
        <p className="text-body" style={{ marginBottom: 28 }}>
          {text.intro} <em>{text.illustrative}</em>
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 280 }}>
            <caption className="text-label" style={{ textAlign: 'left', marginBottom: 8 }}>
              {text.caption}
            </caption>
            <thead>
              <tr>
                {text.columns.map((heading) => (
                  <th key={heading} className="text-label" style={{ textAlign: 'left', padding: '8px 12px 8px 0' }}>
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody id="case-rows">
              {caseFile.steps.map((step, index) => {
                const mark = MARK[step.result]
                return (
                  <tr key={step.id} style={{ borderTop: '1px solid var(--border-default)' }}>
                    <th scope="row" className="text-body" style={{ textAlign: 'left', fontWeight: 600, padding: '14px 12px 14px 0' }}>
                      {step.step}
                    </th>
                    <td className="text-body case-reported" style={{ padding: '14px 12px 14px 0', animationDelay: `${index * 0.18}s` }}>
                      <span aria-hidden="true" style={{ color: 'var(--accent-success)' }}>● </span>
                      {step.reported}
                    </td>
                    <td className="text-body case-actual" style={{ padding: '14px 0', animationDelay: `${1.67 + index * 0.08}s` }}>
                      <span aria-hidden="true" style={{ color: mark.color }}>{mark.word === text.marks.pending ? '… ' : mark.word === text.marks.confirmed ? '● ' : '× '}</span>
                      {step.actual}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <button type="button" className="btn-tertiary" style={{ marginTop: 16 }} data-replay="#case-rows">
          Replay this case
        </button>
        <p className="text-body" style={{ marginTop: 24, maxWidth: 640 }}>
          {text.closing}
        </p>
      </div>
      <SeamAnchor id="hero-s2" end role="node" />
    </section>
  )
}
