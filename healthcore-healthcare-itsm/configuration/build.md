# Configuration notes

## Incident and service model

Use dedicated demo business services: EHR, Patient Portal, Pharmacy System, PACS, Clinical Applications, and Hospital Network. Locations stand in for Emergency Department, ICU, Radiology, Pharmacy, Laboratory, and Administration. Clinical impact is a scoped Incident choice field. If the instance does not expose a native incident-to-problem field, a scoped reference to Problem preserves the association. Do not add unrelated records to the project query.

Routing is opt-in for fictional records with the `[HC-DEMO]` marker and an approved demo business service. Security-marked incidents route to Security Operations. EHR goes to EHR Support, Hospital Network to Healthcare Infrastructure, and the other named clinical systems to Clinical Applications. Critical clinical impact sets high impact and urgency. Calculated priority remains under standard ServiceNow rules.

The project SLA starts for an active, marked P1 incident with a project service. It is four elapsed hours and stops on resolution/closure/cancellation. It does not change the instance's existing SLA definitions.

## Problem and Change

The recurrence rule runs after insert on fictional EHR outage records. It checks a seven-day window; at three or more events it creates or reuses one active Problem and links eligible records. Advancing the reviewed Problem to Fix in Progress stages a Normal Change when one does not exist. An after rule checks the persisted transition. The Change includes risk, justification, implementation, test, and backout plans. No real deployment is performed.

## Catalog, approvals and fulfillment

Create a separate HealthCore catalog and category. Configure EHR Access Request, VPN Access, Software Installation, Hardware Request, Patient Portal Access, and Clinical Application Access. Keep the demonstration limited to admin and approved fictional profiles.

Attach the active Service Catalog flow to the EHR item only. The native Ask for Approval action creates the manager approval. The approval Business Rule checks the exact EHR item, fictional requester, approver and state; only an approved manager record allows Security review. The catalog request stays pending while Security review is outstanding. Rejection at either step cancels the request. Dual approval creates one fulfillment task with a duplicate check. On successful task completion, the request closes and a demo-only notification is generated.

## Dashboard and operational boundaries

The Operations Dashboard shows live demo counts and links to native reports. Reports cover service routing, critical incidents, SLA outcome and breaches, problems, changes, and open requests. The dashboard is for instance admins. Do not turn on live email or point the demo at a real hospital, identity provider or EHR.
