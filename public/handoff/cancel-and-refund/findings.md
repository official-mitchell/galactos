# Findings

Illustrative. Not a client file.

1. The cancel call reported acceptance and the subscription stayed active. That is the first repair, because the customer will be charged again.
2. The refund call returned HTTP 200 and settlement is still open. Keep it pending. Do not call it failed or done.
3. The help desk closed the ticket from the agent's report. Closing the ticket did not check billing.

Guess, labeled as a guess: the cancel call treated acceptance as completion. The logs in this folder do not show why.
