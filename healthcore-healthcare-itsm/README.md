# HealthCore Healthcare ITSM

A fictional hospital IT operations demo built in a ServiceNow Personal Developer Instance. This project manages IT outages and access requests, not clinical care or patient records.

## Verified in ServiceNow

- **Incident and CMDB:** Six fictional healthcare services, six department locations and five support groups. Tested EHR, clinical applications, network and Security routing. A critical EHR outage became P1.
- **Problem and Change:** Four repeated EHR outage incidents were associated with one Problem. Its linked Normal Change went through native assessment, authorization, scheduling, implementation, review and successful closure as a tabletop simulation.
- **Service Catalog:** Six items are configured. The EHR item is linked to an active Service Catalog flow. Flow Designer creates the manager approval; narrowly scoped Business Rules then handle Security review and fulfillment.
- **SLA:** The native four-hour P1 resolution SLA attached to the critical incident and completed without a breach when it was resolved.
- **Reporting:** An administrator-only Operations Dashboard with live demo counts and seven separately configured ServiceNow reports.

## EHR request workflow

Manager approval comes first. Security approval is requested only after the manager approves. Rejection at either step closes the request without creating a fulfillment task. When both approve, one task goes to EHR Support. Completing the simulated task closes the request and generates a demo notification.

[Architecture diagrams](architecture/workflows.md) · [Configuration notes](configuration/build.md) · [Verified test results](test-cases/acceptance.md) · [Walkthrough](demo/walkthrough.md)

## Scope and safeguards

No patient information, real user credentials, private instance URLs, or record IDs are included. The approval and fulfillment tests used fictional records only and did not grant access to any EHR. Outbound email was disabled. The other five catalog items are configured examples; their fulfillment was not independently tested. The REST payloads are examples, not an installed external integration. The reference JavaScript is not a ServiceNow installer or update set.

Run the portable checks with `node --test test-cases/rules.test.cjs`.
