/* 2026-12-16: MAX-1574 / MAX-1570 review copy. Hero jargon line is gone. The refund case names the customer request and the billing result.
   2026-12-09: MAX-1542 homeCopy holds all v2 page text, one block per section. Components read from it and keep layout only.
   2026-11-06: MAX-1029 stores CANONICAL_DEFINITION once. Footer microline from §9.3.
   2026-11-03: MAX-1001 copy moved out of components, keyed by section id. */

export const CANONICAL_DEFINITION =
  'Galactos follows consequential AI-enabled workflows from trigger to verified business completion.'

export const copy: Record<string, Record<string, string>> = {
  'section-hero': {
    agent: 'workflow-router-v3',
  },
  'section-divergence': {
    caseTitle: 'Customer requests cancellation + refund',
  },
}

/** v2 page text. Section keys follow the section ids in sections.ts. */
export const homeCopy = {
  hero: {
    eyebrow: 'For teams already running AI agents',
    headline: 'Your AI workflow can say “done” before the real work is done.',
    lede: 'Galactos checks whether one critical workflow produces its intended business outcome, then shows your engineers what to test and fix.',
    primaryCta: 'Walk me through the workflow',
    secondaryCta: 'See what your engineers receive',
    nodes: [
      { id: 'model', label: 'model', mark: 'ok' },
      { id: 'api', label: 'API', mark: 'ok' },
      { id: 'job', label: 'job', mark: 'ok' },
      { id: 'ticket', label: 'ticket', mark: 'ok' },
      { id: 'outcome', label: 'outcome', mark: 'bad' },
    ],
    stepsText: 'model API job ticket outcome',
    passed: 'passed',
    failed: 'failed',
  },
  case: {
    headline: 'A customer asked to cancel and get a refund. The subscription is still active.',
    intro: 'This is an example, not a client. The workflow reported that the cancellation and the refund were finished.',
    illustrative: '',
    caption: 'Example cancellation: what each step reported, and what billing showed',
    columns: ['Reported', 'Billing record'],
    closing:
      'Support closed the ticket. Billing still showed an active subscription, and the refund had not settled. The cancellation was accepted. It was never completed.',
    marks: {
      confirmed: 'Confirmed',
      pending: 'Pending',
      failed: 'Failed',
      wrong: 'Wrong',
    },
  },
  recognition: {
    label: 'When this becomes a Galactos problem',
    headline: 'Any one of these is reason to check.',
    intro: 'For a workflow that touches customers, money or operations:',
    signals: [
      'Misses happen and are hard to reproduce.',
      'Someone still checks its work by hand.',
      'One system says finished; the system of record disagrees.',
      'Retries or handoffs duplicate or drop actions.',
      'Rules or permissions change faster than the workflow.',
      'Nobody can rebuild a bad case from start to finish.',
    ],
    notForYou:
      "You probably don't need us if nothing is running yet, you want a company-wide AI program, or your team can already show from the system of record that each critical case finished correctly.",
  },
  deliverables: {
    label: 'What your engineers receive',
    headline: 'A definition of done, and the evidence for every gap.',
    subhead: 'Plain files your engineers can read, compare and keep.',
    sample: `# Illustrative. Not a client file.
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
escalate_to: billing_ops`,
    caption: 'What the diagnostic includes, and what the optional sprint adds',
    columns: ['File', 'Answers', 'Diagnostic', 'Sprint'],
    files: [
      ['completion-contract.yaml', 'What counts as done?', 'Yes', 'Yes'],
      ['evidence-map.md', 'What proves each step?', 'Yes', 'Yes'],
      ['findings.md', 'What breaks, and what first?', 'Yes', 'Yes'],
      ['test-cases.json', 'What must keep passing?', 'Starter', 'Full agreed set'],
      ['test_workflow.py', 'Can we rerun the check?', 'No', 'Yes'],
      ['Handoff notes', 'What changed, who owns it?', 'No', 'Yes'],
    ],
    objectionQuote: '“Our team and eval tools already do this.”',
    objectionBody:
      "They may. Eval tools run tests. Someone still has to decide what done means for your business and which record proves it. If your team can already show that, you don't need us.",
  },
  failures: {
    headline: "Six ways a finished workflow isn't finished.",
    families: [
      ['Definition', 'What counts as done?', 'A closed ticket counts as resolved', 'Written completion contract'],
      ['Authority', 'Who may act?', 'An injected message triggers a refund', 'Limits outside the model'],
      ['Judgment', 'What did it rest on?', 'An old policy is applied', 'Versioned policy and sources'],
      ['Execution', 'Did it happen, once?', 'A retry refunds twice', 'Safe-retry keys'],
      ['Follow-through', 'Did it hold? Who owns exceptions?', 'The subscription renews anyway', 'Later recheck, owned queue'],
      ['Change and visibility', 'Would you see it break again?', 'A prompt change skips a check', 'Trace and regression tests'],
    ],
    examplePrefix: 'Example:',
    controlPrefix: 'Control:',
    closing: 'The case above is both a Definition and an Execution failure. Not every workflow needs all six controls.',
  },
  method: {
    headline: 'Follow the business outcome, not the green checks.',
    steps: [
      ['Define completion.', 'What must be true for the obligation to be met.'],
      ['Trace execution.', 'How real cases moved across models, systems and people.'],
      ['Verify actual state.', 'Compare the system of record with what was reported.'],
      ['Reconstruct divergence.', 'Find where intent and execution separated.'],
      ['Confirm causes.', 'Separate what logs and tests support from guesses.'],
      ['Prioritize repairs.', 'Rank by consequence, recurrence and difficulty, each with a test.'],
    ],
    closing:
      'Historical and read-only evidence comes first. Sandbox or controlled production testing is used only when appropriate to the engagement.',
  },
  engagement: {
    headline: 'One workflow. Diagnose it, then fix it if you choose.',
    diagnosticTitle: 'Reliability diagnostic',
    sprintTitle: 'Fix-it sprint (optional)',
    rows: [
      ['Question', 'Where does reported success differ from the outcome, and why?', 'Can we close the biggest gap and show it stays closed?'],
      ['You get', 'Contract, evidence map, findings, test plan', 'Smallest working control, runnable tests, handoff'],
      ['What changes', 'Nothing. We recommend.', 'Agreed code, reviewed and merged by your team'],
    ],
    takeFindings: 'You can take the findings and make the fixes yourselves.',
    notAudit: 'We check whether limits on actions are enforced. This is not a security audit, ongoing monitoring or a new platform.',
  },
  cta: {
    lede: "Tell us what it should do, where you're unsure and what you can see today. If a diagnostic isn't the right fit, we'll say so.",
  },
} as const
