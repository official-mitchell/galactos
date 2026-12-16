/* 2026-12-16: MAX-1573 removes the original output specimen cards. The sample and file table stay.
   2026-12-14: kept the illustrative handoff link and MAX-1553 deliverables_view.
   The event fires once when the section enters view. Highlights done_when, then not_proof, once in CSS.
   The file table stacks on phones.
   2026-12-09: MAX-1542 text comes from homeCopy.deliverables.
   2026-12-09: v2 section 4. Sample completion contract and the file table. */
import { useEffect, useRef } from 'react'
import { trackContact } from '../../analytics/track'
import { homeCopy } from '../../content/copy'
import { storySectionProps } from '../../content/sections'

const text = homeCopy.deliverables

export function Deliverables() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        observer.disconnect()
        trackContact('deliverables_view')
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="section-deliverables"
      {...storySectionProps('section-deliverables')}
      style={{ padding: '88px 0' }}
    >
      <div className="container-editorial">
        <p className="text-label" style={{ marginBottom: 12 }}>
          {text.label}
        </p>
        <h2 className="text-display-lg" style={{ maxWidth: 680, marginBottom: 12 }}>
          {text.headline}
        </h2>
        <p className="text-body" style={{ marginBottom: 24 }}>
          {text.subhead}
        </p>
        <pre
          className="text-meta"
          style={{
            margin: '0 0 12px',
            padding: 16,
            overflow: 'auto',
            border: '1px solid var(--border-default)',
            borderRadius: 8,
            background: 'var(--surface-raised)',
            whiteSpace: 'pre-wrap',
          }}
        >
          {text.sample.split('\n').map((line, index) => {
            const kind = line.startsWith('done_when') || line.includes('billing.')
              ? 'sample-hl sample-hl-done'
              : line.startsWith('not_proof') || line.trimStart().startsWith('- the') || line.includes('HTTP 200') || line.includes('closed support')
                ? 'sample-hl sample-hl-gap'
                : ''
            return (
              <span key={`${index}-${line}`} className={kind}>
                {line}
                {'\n'}
              </span>
            )
          })}
        </pre>
        <p className="text-body" style={{ marginBottom: 28 }}>
          <a href="/handoff/cancel-and-refund/">Read the illustrative handoff</a>
        </p>
        <div style={{ overflowX: 'auto' }}>
        <table className="file-table" style={{ width: '100%', borderCollapse: 'collapse' }}>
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
          <tbody>
            {text.files.map((row) => (
              <tr key={row[0]} style={{ borderTop: '1px solid var(--border-default)' }}>
                {row.map((cell, index) => (
                  <td key={`${row[0]}-${index}`} className="text-body" style={{ padding: '12px 12px 12px 0', fontWeight: index === 0 ? 600 : 400 }}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        </div>
        <p className="text-body" style={{ marginTop: 28, maxWidth: 680 }}>
          <strong>{text.objectionQuote}</strong> {text.objectionBody}
        </p>
      </div>
    </section>
  )
}
