# Evidence map

Illustrative. Not a client file.

| Step | Reported | Record that would prove it | This case |
| --- | --- | --- | --- |
| Request read | Cancel and refund | The stored request | Confirmed |
| Policy check | Eligible | The policy version that applied | Confirmed |
| Refund call | HTTP 200 | billing.refund.status == succeeded | Pending |
| Cancel call | Accepted | billing.subscription.status == canceled | Failed |
| Help desk | Ticket resolved | The billing states above | Wrong |

HTTP 200, the agent's last message, and a closed ticket are not proof.
