/* 2026-12-09: v2 recognition. Six signals and a way out. No meter, no cycling cards, no 37% figure.
   2026-11-05: MAX-1022 rebuilt to galactos-mock-recognition.png. */
import { storySectionProps } from '../../content/sections'

const SIGNALS = [
  'Misses happen and are hard to reproduce.',
  'Someone still checks its work by hand.',
  'One system says finished; the system of record disagrees.',
  'Retries or handoffs duplicate or drop actions.',
  'Rules or permissions change faster than the workflow.',
  'Nobody can rebuild a bad case from start to finish.',
]

export function Recognition() {
  return (
    <section id="section-recognition" {...storySectionProps('section-recognition')} style={{ padding: '88px 0' }}>
      <div className="container-editorial">
        <p className="text-label" style={{ marginBottom: 12 }}>
          When this becomes a Galactos problem
        </p>
        <h2 className="text-display-lg" style={{ maxWidth: 640, marginBottom: 12 }}>
          Any one of these is reason to check.
        </h2>
        <p className="text-body" style={{ marginBottom: 24 }}>
          For a workflow that touches customers, money or operations:
        </p>
        <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, listStyle: 'none', margin: 0, padding: 0 }}>
          {SIGNALS.map((signal) => (
            <li key={signal} className="text-body" style={{ borderTop: '1px solid var(--border-default)', paddingTop: 12 }}>
              {signal}
            </li>
          ))}
        </ul>
        <p className="text-body" style={{ marginTop: 28, maxWidth: 640, fontWeight: 600 }}>
          You probably don't need us if nothing is running yet, you want a company-wide AI program, or your team can already show from the system of record that each critical case finished correctly.
        </p>
      </div>
    </section>
  )
}
