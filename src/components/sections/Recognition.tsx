/* 2026-12-09: MAX-1542 text comes from homeCopy.recognition.
   2026-12-09: v2 recognition. Six signals and a way out. No meter, no cycling cards, no 37% figure.
   2026-11-05: MAX-1022 rebuilt to galactos-mock-recognition.png. */
import { homeCopy } from '../../content/copy'
import { storySectionProps } from '../../content/sections'

const text = homeCopy.recognition

export function Recognition() {
  return (
    <section id="section-recognition" {...storySectionProps('section-recognition')} style={{ padding: '88px 0' }}>
      <div className="container-editorial">
        <p className="text-label" style={{ marginBottom: 12 }}>
          {text.label}
        </p>
        <h2 className="text-display-lg" style={{ maxWidth: 640, marginBottom: 12 }}>
          {text.headline}
        </h2>
        <p className="text-body" style={{ marginBottom: 24 }}>
          {text.intro}
        </p>
        <ul style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16, listStyle: 'none', margin: 0, padding: 0 }}>
          {text.signals.map((signal) => (
            <li key={signal} className="text-body" style={{ borderTop: '1px solid var(--border-default)', paddingTop: 12 }}>
              {signal}
            </li>
          ))}
        </ul>
        <p className="text-body" style={{ marginTop: 28, maxWidth: 640, fontWeight: 600 }}>
          {text.notForYou}
        </p>
      </div>
    </section>
  )
}
