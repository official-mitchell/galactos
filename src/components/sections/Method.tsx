/* 2026-12-11: the step marker runs once in CSS. Replay is wired by the lazy PageTrace chunk. A link opens the longer method page.
   2026-12-09: MAX-1542 text comes from homeCopy.method.
   2026-12-09: v2 section 6. Six steps visible at rest. One citation, the τ-bench note.
   2026-11-05: MAX-1025 replay control, s9_view, method_replay. */
import { Evidence } from '../Evidence'
import { homeCopy } from '../../content/copy'
import { evidenceById } from '../../content/evidence'
import { storySectionProps } from '../../content/sections'

const text = homeCopy.method
const note = evidenceById.E1

export function Method() {
  return (
    <section id="section-method" {...storySectionProps('section-method')} style={{ padding: '88px 0' }}>
      <div className="container-editorial">
        <h2 className="text-display-lg" style={{ maxWidth: 720, marginBottom: 24 }}>
          {text.headline}
        </h2>
        <div id="method-marker" className="method-marker" aria-hidden="true" />
        <ol style={{ margin: '0 0 12px', padding: '0 0 0 18px', listStyle: 'none', display: 'grid', gap: 12, borderInlineStart: '1px solid var(--border-default)' }}>
          {text.steps.map(([title, body], index) => (
            <li key={title} className="text-body" style={{ position: 'relative' }}>
              <span aria-hidden="true" style={{ position: 'absolute', insetInlineStart: -23, top: '0.6em', height: 9, width: 9, borderRadius: '50%', background: 'var(--accent-info)' }} />
              <strong>{index + 1}. {title}</strong> {body}
            </li>
          ))}
        </ol>
        <button type="button" className="btn-tertiary" style={{ marginBottom: 16 }} data-replay="#method-marker">
          Replay the steps
        </button>
        <p className="text-body" style={{ maxWidth: 680 }}>
          {text.closing}
        </p>
        <p className="text-body" style={{ marginTop: 16 }}>
          <a href="/method">Other domains, divergence types, and verification levels</a>
        </p>
        <Evidence id="E1" kind={note.kind} label={note.label} href={note.href} />
      </div>
    </section>
  )
}
