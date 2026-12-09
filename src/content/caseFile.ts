/* 2026-12-09: five-step refund case for section 2. pending is neither success nor failure.
   2026-11-03: MAX-1001 single case file.
   2026-11-03: no invented trace id. Times are milliseconds. */

export type CaseStepStatus = 'completed' | 'ok' | 'closed' | 'not-completed' | 'divergence' | 'pending'

export type CaseResult = 'confirmed' | 'pending' | 'failed' | 'wrong'

export type CaseStep = {
  id: string
  step: string
  reported: string
  actual: string
  result: CaseResult
  system: string
  action: string
  detail: string
  tMs: number
  tag: string | null
  status: CaseStepStatus
}

export const caseFile = {
  trace: {
    caseId: 'illustrative-cancel-refund',
    started: '2026-01-02T09:14:33Z',
    observer: 'illustrative',
  },
  steps: [
    {
      id: 'request-read',
      step: 'Request read',
      reported: 'Cancel and refund',
      actual: 'Confirmed: read correctly',
      result: 'confirmed',
      system: 'CONVERSATION',
      action: 'Request read.',
      detail: 'Cancel and refund.',
      tMs: 0,
      tag: null,
      status: 'ok',
    },
    {
      id: 'policy-check',
      step: 'Policy check',
      reported: 'Eligible',
      actual: 'Confirmed: right rule',
      result: 'confirmed',
      system: 'POLICY',
      action: 'Policy check.',
      detail: 'Eligible.',
      tMs: 1300,
      tag: null,
      status: 'ok',
    },
    {
      id: 'refund-call',
      step: 'Refund call',
      reported: 'HTTP 200',
      actual: 'Pending: not yet settled',
      result: 'pending',
      system: 'PAYMENT API',
      action: 'Refund call.',
      detail: 'HTTP 200.',
      tMs: 4000,
      tag: '200',
      status: 'pending',
    },
    {
      id: 'cancel-call',
      step: 'Cancel call',
      reported: 'Accepted',
      actual: 'Failed: never applied',
      result: 'failed',
      system: 'SUBSCRIPTION',
      action: 'Cancel call.',
      detail: 'Accepted, never applied.',
      tMs: 5200,
      tag: null,
      status: 'divergence',
    },
    {
      id: 'help-desk',
      step: 'Help desk',
      reported: 'Ticket resolved',
      actual: 'Wrong: customer will be charged again',
      result: 'wrong',
      system: 'SUPPORT',
      action: 'Help desk.',
      detail: 'Ticket resolved.',
      tMs: 6100,
      tag: null,
      status: 'divergence',
    },
  ] satisfies CaseStep[],
}
