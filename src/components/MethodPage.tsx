/* 2026-12-09: MAX-1559 method page. Other-domain examples, divergence types,
   verification levels, and the boundary between a check and a judgment.
   Examples are illustrative. The Prevention and Remediation framework stays with the owner. */
import { SiteHeader } from './shell/SiteHeader'
import { SiteFooter } from './shell/SiteFooter'

const DOMAINS = [
  ['Support', 'The agent says the refund was issued. Billing still shows the subscription active.'],
  ['Revenue', 'The agent says the lead was routed. No owner and no follow-up exist in the CRM.'],
  ['Knowledge', 'The agent says it answered. The source it used was obsolete or not allowed.'],
]

const DIVERGENCES = [
  ['Unsettled', 'A call was accepted, and the system of record has not reached the required state.'],
  ['Never applied', 'A step reported success, and the record shows the change did not happen.'],
  ['Wrong close', 'A ticket or message says finished, and the customer outcome is still open.'],
  ['Repeated effect', 'A retry or handoff ran again and produced a second change.'],
]

const LEVELS = [
  ['Conversational', 'What was said. It cannot show that the account changed.'],
  ['Component', 'One call or node met its local contract. The workflow can still be unfinished.'],
  ['Business state', 'The system of record holds the intended state.'],
  ['Later', 'That state is still true after settlement, renewal, or a reopen window.'],
  ['Judgment', 'A person decides when the policy is unclear or the outcome is disputed.'],
]

export function MethodPage({ isDark, onToggleMode }: { isDark: boolean; onToggleMode: () => void }) {
  return (
    <div className="page-frame">
      <SiteHeader isDark={isDark} onToggleMode={onToggleMode} />
      <main id="content" className="method-page">
        <div className="container-editorial">
          <p className="text-label" style={{ marginBottom: 12 }}>Method</p>
          <h1 className="text-display-lg">Follow the business outcome past the green checks.</h1>
          <p className="text-body" style={{ maxWidth: 680, marginBottom: 28 }}>
            The homepage case is a refund. The same split shows up in other work. Each example is illustrative.
          </p>
          <h2 className="text-display-lg" style={{ fontSize: 28, marginBottom: 12 }}>Other domains</h2>
          <ul style={{ margin: '0 0 28px', padding: 0, listStyle: 'none', display: 'grid', gap: 12 }}>
            {DOMAINS.map(([name, body]) => (
              <li key={name} className="text-body"><strong>{name}.</strong> {body}</li>
            ))}
          </ul>
          <h2 className="text-display-lg" style={{ fontSize: 28, marginBottom: 12 }}>Divergence types</h2>
          <p className="text-body" style={{ maxWidth: 680 }}>
            A divergence is a split between what was reported and what the record shows. These four are the ones the refund case uses. They are not a complete catalog.
          </p>
          <ul style={{ margin: '12px 0 28px', padding: 0, listStyle: 'none', display: 'grid', gap: 12 }}>
            {DIVERGENCES.map(([name, body]) => (
              <li key={name} className="text-body"><strong>{name}.</strong> {body}</li>
            ))}
          </ul>
          <h2 className="text-display-lg" style={{ fontSize: 28, marginBottom: 12 }}>Verification levels</h2>
          <p className="text-body" style={{ maxWidth: 680 }}>
            A closer check can pass while a deeper one fails. Naming the level keeps a green step from standing in for the outcome.
          </p>
          <ol style={{ margin: '12px 0 28px', paddingLeft: 20, display: 'grid', gap: 10 }}>
            {LEVELS.map(([name, body]) => (
              <li key={name} className="text-body"><strong>{name}.</strong> {body}</li>
            ))}
          </ol>
          <h2 className="text-display-lg" style={{ fontSize: 28, marginBottom: 12 }}>Where a person stays in the loop</h2>
          <div className="boundary">
            <div>
              <strong>Check against the record.</strong>
              <p className="text-body">When the intended state is explicit and a system can be read, compare that record with what was reported.</p>
            </div>
            <div className="human">
              <strong>Ask a person.</strong>
              <p className="text-body">When the policy conflicts, the exception has no rule, or the outcome itself is disputed.</p>
            </div>
          </div>
          <p className="text-body"><a href="/#section-method">Back to the six steps</a></p>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
