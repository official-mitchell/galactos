/* 2026-12-09: v2 section 5. Six families, no mini diagrams. */
import { storySectionProps } from '../../content/sections'

const FAMILIES = [
  ['Definition', 'What counts as done?', 'A closed ticket counts as resolved', 'Written completion contract'],
  ['Authority', 'Who may act?', 'An injected message triggers a refund', 'Limits outside the model'],
  ['Judgment', 'What did it rest on?', 'An old policy is applied', 'Versioned policy and sources'],
  ['Execution', 'Did it happen, once?', 'A retry refunds twice', 'Safe-retry keys'],
  ['Follow-through', 'Did it hold? Who owns exceptions?', 'The subscription renews anyway', 'Later recheck, owned queue'],
  ['Change and visibility', 'Would you see it break again?', 'A prompt change skips a check', 'Trace and regression tests'],
]

export function FailureMap() {
  return (
    <section id="section-failures" {...storySectionProps('section-failures')} style={{ padding: '88px 0' }}>
      <div className="container-editorial">
        <h2 className="text-display-lg" style={{ maxWidth: 720, marginBottom: 24 }}>
          Six ways a finished workflow isn't finished.
        </h2>
        <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16, listStyle: 'none', margin: 0, padding: 0 }}>
          {FAMILIES.map(([name, ask, example, control]) => (
            <li key={name} style={{ border: '1px solid var(--border-default)', borderRadius: 8, padding: 16 }}>
              <h3 className="text-body" style={{ margin: '0 0 8px', fontWeight: 700 }}>{name}</h3>
              <p className="text-body" style={{ margin: '0 0 8px' }}>{ask}</p>
              <p className="text-meta" style={{ margin: '0 0 8px' }}>Example: {example}</p>
              <p className="text-meta" style={{ margin: 0 }}>Control: {control}</p>
            </li>
          ))}
        </ul>
        <p className="text-body" style={{ marginTop: 24, maxWidth: 680 }}>
          The case above is both a Definition and an Execution failure. Not every workflow needs all six controls.
        </p>
      </div>
    </section>
  )
}
