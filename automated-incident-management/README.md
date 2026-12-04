# Automated Incident Management on ServiceNow

A Personal Developer Instance (PDI) demo that routes incoming incidents, tracks a resolution SLA, and escalates an open ticket before the deadline.

## What it does

- Assigns a group using business service, category, and subcategory. Preserves an existing group.
- Applies a native five-minute resolution SLA to incidents explicitly marked for this demo. The short duration is for demonstration, not a production policy.
- Checks once a minute for open demo tickets in the final two minutes before their deadline. Moves an eligible ticket to L2 and writes a work note. Skips completed, breached, and already escalated tickets.
- Generates caller and assignee notifications on assignment or status changes. The test instance did not send outbound email; only fictional recipients were used.

## Architecture

```mermaid
flowchart LR
  A[Marked incident] --> B[Before-insert Business Rule]
  B --> C[Assignment group]
  A --> D[Native Task SLA]
  D --> E[Scheduled pre-breach check]
  E --> F[L2 assignment and work note]
  C --> G[After Business Rule]
  F --> G
  H[State change] --> G
  G --> I[Event and demo notification]
```

## Verified in ServiceNow

| Test | Observed result |
| --- | --- |
| Network / DNS | Routed to Network L1 |
| Hardware / keyboard | Routed to Endpoint L1 |
| Campus Portal service overrides Hardware | Routed to Application L1 |
| Inquiry / email | Routed to Network L1 |
| General inquiry without a match | Routed to Service Desk L1 |
| Unmarked control | No project routing or SLA |
| Scheduled escalation | Open DNS incident reached L2 **80 seconds before** its deadline; one escalation work note |
| SLA lifecycle | All five marked test incidents resolved; all five project SLAs completed without a breach |
| Notifications | ServiceNow generated messages to fictional recipients; no external delivery tested |

## Reproduce and review

Use a non-production ServiceNow PDI. See [configuration and demo steps](docs/configuration.md). The reference routing function and local tests are a readable copy of the decision logic, not a ServiceNow update set or one-click installer.

```sh
node --test test/routing.test.cjs
```

## Sharing

No instance URL, record IDs, account credentials, real data, or proprietary ServiceNow code are included. Keep screenshots cropped to the fictional demo records before adding them to a public repository.
