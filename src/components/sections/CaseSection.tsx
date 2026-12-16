/* 2026-12-16: MAX-1570 review. The refund case is a step sequence, not a table.
   No replay control. Reported and billing stay distinct without a green wash.
   2026-12-09: text comes from homeCopy.case. Pending is neither green nor orange. */
import { caseFile, type CaseResult } from '../../content/caseFile'
import { homeCopy } from '../../content/copy'
import { storySectionProps } from '../../content/sections'
import { SeamAnchor } from '../shell/SeamAnchor'

const text = homeCopy.case

const MARK: Record<CaseResult, { word: string; glyph: string }> = {
  confirmed: { word: text.marks.confirmed, glyph: '✓' },
  pending: { word: text.marks.pending, glyph: '–' },
  failed: { word: text.marks.failed, glyph: '×' },
  wrong: { word: text.marks.wrong, glyph: '×' },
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
        <p className="text-body" style={{ marginBottom: 28, maxWidth: 640 }}>
          {text.intro}
        </p>
        <p className="visually-hidden">{text.caption}</p>
        <ol className="case-rail" aria-label={text.caption}>
          {caseFile.steps.map((step, index) => {
            const mark = MARK[step.result]
            const detail = step.actual.replace(/^[^:]+:\s*/, '')
            const sentence = detail.charAt(0).toUpperCase() + detail.slice(1)
            return (
              <li key={step.id} className="case-step">
                <span className="case-index" aria-hidden="true">{index + 1}</span>
                <div className="case-step-body">
                  <h3 className="case-step-name">{step.step}</h3>
                  <div className="case-pair">
                    <div>
                      <p className="case-kicker">{text.columns[0]}</p>
                      <p className="case-fact">
                        <span className="case-mark case-mark-reported" aria-hidden="true">✓</span>
                        <span>{step.reported}</span>
                      </p>
                    </div>
                    <div>
                      <p className="case-kicker">{text.columns[1]}</p>
                      <p className="case-fact">
                        <span className={`case-mark case-mark-${step.result}`} aria-hidden="true">{mark.glyph}</span>
                        <span><strong className="case-word">{mark.word}.</strong> {sentence}</span>
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ol>
        <p className="text-body" style={{ marginTop: 24, maxWidth: 640 }}>
          {text.closing}
        </p>
      </div>
      <SeamAnchor id="hero-s2" end role="node" />
    </section>
  )
}
