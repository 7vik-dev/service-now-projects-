# Verified acceptance results

| Case | Expected | Observed in the PDI |
| --- | --- | --- |
| Critical EHR outage | EHR Support, P1, four-hour resolution SLA | Routed to EHR Support at P1; native SLA attached for exactly four hours and completed without breach after resolution |
| Clinical applications, network and Security | Different support groups by service and marker | Portal, PACS and Pharmacy routed to Clinical Applications; network routed to Healthcare Infrastructure; marked Security incident routed to Security Operations |
| Recurring EHR outage | One linked Problem | Four fictional EHR tickets linked to one recurring-outage Problem; RCA and Problem resolution verified |
| Controlled change | Assessment, authorization, schedule, implementation, review and closure | Linked Normal Change traversed all those native stages and closed Successful; no real EHR or infrastructure touched |
| EHR request approved | Manager, then Security, then fulfillment | Exactly one task assigned to EHR Support; successful task completion closed the request |
| Manager rejection | Stop before Security or fulfillment | Request canceled; no Security approval row or fulfillment task |
| Security rejection | Stop before fulfillment | Manager approved, Security rejected, and no fulfillment task was created |
| Demo notification | Queue only | Completion notification generated for the fictional requester; outbound SMTP remained off |
| Dashboard | Render live PDI metrics | HealthCore app navigation opened the working Operations Dashboard; seven report definitions saved |

Scope: status is from the fictional ServiceNow demo. No live email, external REST integration, production performance, or real access provisioning is claimed.
