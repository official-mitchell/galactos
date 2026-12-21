# C-184 • Illustrative findings

**Incomplete at 10:05.** Support closed the case at 09:03. Renewal was required off by 10:00. The Subscription Record and Billing Schedule still show an active subscription with renewal scheduled. The customer may be charged again. The refund is pending within its three-business-day window.

**Cause unconfirmed.** Join the job ID to worker attempts. A timely committed write for the correct account rules out a missing write. Check the effective-date rule against the agreement and compare primary history with read revisions to exclude a stale display.

**First priority.** Support should reopen the case. Billing Operations should verify the schedule before the next run. Payments Operations should reconcile the original payment before any retry. Do not issue a second credit.

**Proposed repair.** Billing Engineering should hold closure until all required conditions are independently verified. Keep exceptions open with an owner. Reject a change that closes a missing-read case, issues a second refund or blocks a valid completion. See test-cases.json.
