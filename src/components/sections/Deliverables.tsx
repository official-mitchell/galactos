/* 2026-12-09: v2 section 4. Sample completion contract and the file table.
   No link to a sample handoff until that folder exists. */
import { storySectionProps } from '../../content/sections'

const FILES = [
  ['completion-contract.yaml', 'What counts as done?', 'Yes', 'Yes'],
  ['evidence-map.md', 'What proves each step?', 'Yes', 'Yes'],
  ['findings.md', 'What breaks, and what first?', 'Yes', 'Yes'],
  ['test-cases.json', 'What must keep passing?', 'Starter', 'Full agreed set'],
  ['test_workflow.py', 'Can we rerun the check?', 'No', 'Yes'],
  ['Handoff notes', 'What changed, who owns it?', 'No', 'Yes'],
]

const SAMPLE = `# Illustrative. Not a client file.
workflow: cancel_and_refund
done_when:
  - billing.subscription.status == "canceled"
  - billing.refund.status == "succeeded"
proof_source: billing system of record
not_proof:
  - the agent's final message
  - HTTP 200 from the refund call
  - a closed support ticket
if_unknown: keep_pending
escalate_to: billing_ops`

export function Deliverables() {
  return (
    <section id="section-deliverables" {...storySectionProps('section-deliverables')} style={{ padding: '88px 0' }}>
      <div className="container-editorial">
        <p className="text-label" style={{ marginBottom: 12 }}>
          What your engineers receive
        </p>
        <h2 className="text-display-lg" style={{ maxWidth: 680, marginBottom: 12 }}>
          A definition of done, and the evidence for every gap.
        </h2>
        <p className="text-body" style={{ marginBottom: 24 }}>
          Plain files your engineers can read, compare and keep.
        </p>
        <pre
          className="text-meta"
          style={{
            margin: '0 0 28px',
            padding: 16,
            overflow: 'auto',
            border: '1px solid var(--border-default)',
            borderRadius: 8,
            background: 'var(--surface-raised)',
            whiteSpace: 'pre-wrap',
          }}
        >
          {SAMPLE}
        </pre>
        <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 520 }}>
          <caption className="text-label" style={{ textAlign: 'left', marginBottom: 8 }}>
            What the diagnostic includes, and what the optional sprint adds
          </caption>
          <thead>
            <tr>
              {['File', 'Answers', 'Diagnostic', 'Sprint'].map((heading) => (
                <th key={heading} className="text-label" style={{ textAlign: 'left', padding: '8px 12px 8px 0' }}>
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {FILES.map((row) => (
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
          <strong>“Our team and eval tools already do this.”</strong> They may. Eval tools run tests. Someone still has to decide what done means for your business and which record proves it. If your team can already show that, you don't need us.
        </p>
      </div>
    </section>
  )
}
