/* 2026-12-09: MAX-1542 text comes from homeCopy.failures.
   2026-12-09: v2 section 5. Six families, no mini diagrams. */
import { homeCopy } from '../../content/copy'
import { storySectionProps } from '../../content/sections'

const text = homeCopy.failures

export function FailureMap() {
  return (
    <section id="section-failures" {...storySectionProps('section-failures')} style={{ padding: '88px 0' }}>
      <div className="container-editorial">
        <h2 className="text-display-lg" style={{ maxWidth: 720, marginBottom: 24 }}>
          {text.headline}
        </h2>
        <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, listStyle: 'none', margin: 0, padding: 0 }}>
          {text.families.map(([name, ask, example, control]) => (
            <li key={name} style={{ border: '1px solid var(--border-default)', borderRadius: 8, padding: 16 }}>
              <h3 className="text-body" style={{ margin: '0 0 8px', fontWeight: 700 }}>{name}</h3>
              <p className="text-body" style={{ margin: '0 0 8px' }}>{ask}</p>
              <p className="text-meta" style={{ margin: '0 0 8px' }}>{text.examplePrefix} {example}</p>
              <p className="text-meta" style={{ margin: 0 }}>{text.controlPrefix} {control}</p>
            </li>
          ))}
        </ul>
        <p className="text-body" style={{ marginTop: 24, maxWidth: 680 }}>
          {text.closing}
        </p>
      </div>
    </section>
  )
}
