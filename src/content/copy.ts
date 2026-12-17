/* 2026-12-17: Diagnostic artifacts are an illustrative sample record, not a customer result.
   2026-12-17: Engagement names the diagnostic and the optional sprint in the visitor’s words.
   2026-12-17: Recognition signals carry a headline, an explanation, and a closed example.
   The method close is no longer on the page.
   2026-12-17: The failure-map close matches the exhibit, and execution names idempotency keys.
   2026-12-17: Deliverables contract headings are title case, and the pending line names billing.
   2026-12-17: The deliverables sample is plain language. The YAML stays in the handoff folder.
   2026-12-17: The recognition close is empty because that paragraph was removed from the page.
   2026-12-16: The illustrative eyebrow string is empty so the page no longer shows it.
   2026-12-16: MAX-1574 / MAX-1570 review copy. Hero jargon line is gone.
   The refund intro and closing paragraph are gone. A short illustrative label remains.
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
    intro: '',
    illustrative: '',
    caption: 'Illustrative example: a customer asked to cancel a subscription and get a refund',
    columns: [],
    closing: '',
    marks: {
      confirmed: 'Confirmed',
      pending: 'Pending',
      failed: 'Failed',
      wrong: 'Wrong',
    },
  },
  recognition: {
    label: 'When This Becomes a Galactos Problem',
    headline: 'Any one of these is reason to check.',
    intro: '',
    signals: [
      {
        title: 'The workflow works most of the time, but failures are hard to reproduce.',
        body: 'A rare miss is hard to catch because most runs still look finished.',
        example: 'A refund workflow succeeds for 99% of cases, but intermittently leaves the subscription active.',
        reported: ['Refund issued', 'Ticket closed'],
        actual: ['Subscription still active'],
      },
      {
        title: 'People manually check automated work because they do not fully trust it.',
        body: 'Teams add human review, which increases costs, slows resolution, and still misses edge cases.',
        example: 'An agent marks the case done, and a person still opens the ledger because the payout can be wrong.',
        reported: ['Review complete'],
        actual: ['A person is still checking'],
      },
      {
        title: 'A component reports success while downstream systems disagree.',
        body: 'One system shows the work completed, but the authoritative source shows it did not.',
        example: 'The ticket is closed in the help desk. The billing record still shows the original charge.',
        reported: ['Ticket closed'],
        actual: ['Charge still open'],
      },
      {
        title: 'Retries, handoffs, or asynchronous steps sometimes create duplicates or omissions.',
        body: 'A retry can issue a second refund, or a handoff can drop a required update.',
        example: 'A retry sends a second refund while the first refund is still settling.',
        reported: ['Refund issued'],
        actual: ['A second refund is in flight'],
      },
      {
        title: 'Business rules, permissions, or source information change faster than the workflow does.',
        body: 'The workflow follows outdated logic, producing a valid completion that is no longer correct.',
        example: 'The permission changed last week. The workflow still applies the old rule and reports success.',
        reported: ['Rule applied'],
        actual: ['The current rule was not used'],
      },
      {
        title: 'When something goes wrong, nobody can reconstruct the entire case end to end.',
        body: 'Signals are spread across models, tools, and systems, making the root cause unclear.',
        example: 'The model trace, the ticket, and the ledger each hold a fragment. No one record shows the case.',
        reported: ['Case logged'],
        actual: ['The full case cannot be rebuilt'],
      },
    ],
    notForYou: '',
  },
  deliverables: {
    label: 'What Your Engineers Receive',
    headline: 'A definition of done, and the evidence for every gap.',
    subhead: 'Plain Files Your Engineers Can Read, Compare and Keep.',
    doneLead: 'Done When Both Are True',
    done: ['Subscription canceled', 'Refund settled'],
    proof: 'Check the billing system.',
    notProofLead: 'These Do Not Prove It',
    notProof: ['An agent message', 'An accepted refund request', 'A closed ticket'],
    pending: 'If billing can’t confirm the cancellation or refund, leave the request pending and send it to Billing Ops.',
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
    objectionTitle: 'Our team and eval tools already do this',
    objectionBody:
      "They may. Eval tools run tests. Someone still has to decide what done means for your business and which record proves it. If your team can already show that, you don't need us.",
  },
  failures: {
    headline: "Six ways a finished workflow isn't finished.",
    families: [
      ['Definition', 'What counts as done?', 'A closed ticket counts as resolved', 'Written completion contract'],
      ['Authority', 'Who may act?', 'An injected message triggers a refund', 'Limits outside the model'],
      ['Judgment', 'What did it rest on?', 'An old policy is applied', 'Versioned policy and sources'],
      ['Execution', 'Did it happen, once?', 'A retry refunds twice', 'Enforced idempotency keys'],
      ['Follow-through', 'Did it hold? Who owns exceptions?', 'The subscription renews anyway', 'Later recheck, owned queue'],
      ['Change and visibility', 'Would you see it break again?', 'A prompt change skips a check', 'Trace and regression tests'],
    ],
    examplePrefix: 'Example:',
    controlPrefix: 'Control:',
    closing: 'The case above illustrates why Definition and Execution matter. Not every workflow needs all six controls.',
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
    closing: '',
  },
  engagement: {
    headline: 'We’ll audit one workflow and fix it if you choose.',
    diagnosticTitle: 'Reliability Diagnostic',
    diagnosticAsk: 'Where does reported success differ from the outcome, and why?',
    diagnosticFoot: 'No production code changes.',
    sprintTitle: 'Fix-It Sprint',
    sprintAsk: 'Can we close the biggest gap and show it stays closed?',
    sprintFoot: 'Your team controls review and merge.',
    decide: 'You decide what happens next.',
    takeFindings: 'You can take the findings and make the fixes yourselves.',
    diagnostic: [
      ['Completion Contract', 'Defines the conditions required for successful completion.'],
      ['Evidence Map', 'Connects execution events with authoritative business records.'],
      ['Findings', 'Documents discrepancies, supported causes, and recommended repairs.'],
      ['Test Plan', 'Specifies how proposed repairs should be evaluated.'],
    ],
    sprint: [
      ['Working Control', 'Addresses the highest-priority agreed reliability gap.'],
      ['Runnable Tests', 'Exercises the implemented control against agreed test cases.'],
    ],
    handoffTitle: 'Engineering Handoff',
    handoffBody: 'Documents changes, tests, and ownership for your team.',
  },
  artifacts: {
    headline: 'Reliability Diagnostic Artifacts in Depth',
    note: 'These panels are illustrative diagnostic outputs for one sample workflow. They are not a customer result, a promise, or a separate offer.',
    contractTitle: 'Completion Contract',
    contractBody: 'Defines the testable conditions required before the workflow can truthfully be considered complete.',
    contractAudiences: ['Product', 'Engineering', 'Operations'],
    contractKind: 'Workflow',
    contractSample: 'Subscription Cancellation & Refund',
    contractColumns: ['Required Postconditions', 'Authoritative Evidence'],
    contractRows: [
      ['Subscription reflects the required cancellation state.', 'Subscription Record'],
      ['Refund reaches the required settlement state.', 'Payment Ledger'],
      ['Future charges comply with cancellation terms.', 'Billing Schedule'],
    ],
    verifyTitle: 'Verification Conditions',
    verify: ['Defined timing windows.', 'Permitted exceptions.', 'Unresolved state ownership.'],
    mapTitle: 'Workflow & Evidence Map',
    mapBody: 'Reconstructs workflow execution and connects operational events with authoritative business records.',
    mapAudiences: ['Engineering', 'Operations'],
    mapCaveat: 'Reported actions are evidence of execution only. They are not terminal proof.',
    mapQuiet: ['Request Read', 'Policy Check'],
    mapReported: [
      ['Refund Call', 'API returned 200.'],
      ['Cancel Call', 'Cancellation job accepted.'],
      ['Help Desk', 'Ticket closed.'],
    ],
    mapRecords: [
      'Refund — pending settlement',
      'Subscription — still active',
      'Support system — ticket closed',
    ],
    registerTitle: 'Evidence-Backed Defect Register',
    registerBody: 'Documents consequential divergences, their supporting evidence, business implications, and supported causes.',
    registerAudiences: ['Engineering', 'Product', 'Risk'],
    registerLabel: 'Observed Divergence',
    registerName: 'Subscription Remains Active',
    registerExpected: 'Expected: Subscription canceled.',
    registerObserved: 'Observed: Subscription still active.',
    registerRows: [
      ['Evidence', 'Subscription Record'],
      ['Consequence', 'Exposure to continued billing.'],
      ['Needs Investigation', 'Cause not yet established.'],
    ],
    planTitle: 'Prioritized Repair & Regression Plan',
    planBody: 'Translates findings into prioritized engineering recommendations and testable acceptance conditions.',
    planAudiences: ['Engineering', 'Technical Leadership'],
    planLabel: 'Plan',
    planName: 'Close the Subscription-State Gap',
    planRows: [
      ['Proposed Repair', 'Only after the cause is verified. A candidate is a cancellation-state propagation failure.'],
      ['Regression Case', 'Trigger an authorized cancellation.'],
      ['Acceptance Condition', 'Confirm the authoritative state within the defined window.'],
    ],
  },
  cta: {
    lede: "Tell us what it should do, where you're unsure and what you can see today. If a diagnostic isn't the right fit, we'll say so.",
  },
} as const
