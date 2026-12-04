# Configuration and demo

## Build in a non-production PDI

1. Create four demo L1 assignment groups (Network, Endpoint, Application, Service Desk), a demo L2 group, and a fictional Campus Portal business service.
2. Add an Incident before-insert Business Rule. Use a starts-with condition on the short description: `[P4-AIM]`. If the incident already has a group, leave it alone. Otherwise apply the [routing function](../src/routing.cjs), map the returned key to your local group, and add a work note. Keep those local reference IDs out of Git.
3. Create a native Incident resolution SLA: five elapsed minutes, no business schedule, starts on marked incidents in a nonterminal state, stops on Resolved, Closed, or Canceled. Use the platform's Default SLA flow.
4. Add a one-minute scheduled check. Read only Task SLA records for this definition, in progress, not breached, with a future planned end no more than two minutes away. Re-read each incident before writing; confirm the tag and nonterminal state, skip incidents already at L2, assign to L2 and add one work note. The escalation group makes repeat scans skip the same ticket while it remains in L2.
5. Add an Incident after Business Rule and register a project-specific event. Queue it on marked ticket creation and when state, group, or assignee changes. Bind an event-driven notification to the demo caller and assignee. Use test accounts and keep outbound mail disabled for the demonstration.

## Live demo

Start with a marked DNS incident. Show the initial Network L1 assignment and Task SLAs. Leave it open to see the move to L2 and the work note. Resolve it before the deadline to demonstrate SLA completion. Then show the service override example and the unmarked control. The project email records demonstrate generation, not SMTP delivery.

## Production boundaries

Use an explicit opt-in field, configurable routing rules, business-hours SLAs, concurrency-safe escalation tracking, and approved notification recipients before adapting this demo for production. Instance defaults, enabled plugins, and permissions can vary.
