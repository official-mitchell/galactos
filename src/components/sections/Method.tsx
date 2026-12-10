/* 2026-12-09: v2 section 6. Six steps visible at rest. One citation, the τ-bench note.
   2026-11-05: MAX-1025 replay control, s9_view, method_replay. */
import { Evidence } from '../Evidence'
import { evidenceById } from '../../content/evidence'
import { storySectionProps } from '../../content/sections'

const STEPS = [
  ['Define completion.', 'What must be true for the obligation to be met.'],
  ['Trace execution.', 'How real cases moved across models, systems and people.'],
  ['Verify actual state.', 'Compare the system of record with what was reported.'],
  ['Reconstruct divergence.', 'Find where intent and execution separated.'],
  ['Confirm causes.', 'Separate what logs and tests support from guesses.'],
  ['Prioritize repairs.', 'Rank by consequence, recurrence and difficulty, each with a test.'],
]

const note = evidenceById.E1

export function Method() {
  return (
    <section id="section-method" {...storySectionProps('section-method')} style={{ padding: '88px 0' }}>
      <div className="container-editorial">
        <h2 className="text-display-lg" style={{ maxWidth: 720, marginBottom: 24 }}>
          Follow the business outcome, not the green checks.
        </h2>
        <ol style={{ margin: '0 0 24px', padding: 0, listStyle: 'none', display: 'grid', gap: 12 }}>
          {STEPS.map(([title, body], index) => (
            <li key={title} className="text-body">
              <strong>{index + 1}. {title}</strong> {body}
            </li>
          ))}
        </ol>
        <p className="text-body" style={{ maxWidth: 680 }}>
          Historical and read-only evidence comes first. Sandbox or controlled production testing is used only when appropriate to the engagement.
        </p>
        <Evidence id="E1" kind={note.kind} label={note.label} href={note.href} />
      </div>
    </section>
  )
}
