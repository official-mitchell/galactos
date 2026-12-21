# C-184 • Illustrative sprint handoff

Save test_workflow.py and test-cases.json together and run `python3 test_workflow.py`. This example classifies local fixtures only. It assumes the effective-date, cutoff and settlement facts have already been checked against the agreed billing clock and business calendar.

Proposed integration for Billing Engineering: check before closure, reopen missed cutoffs and route to Billing Operations. Hold missing ledger reads for Payments Operations. Reconcile by payment reference and reuse the same idempotency key before retrying. The duplicate fixture checks the resulting state. It does not enforce idempotency.

The customer engineering team owns review, integration testing, merge and rollback. No deployed control, delivery guarantee or client result is implied.
