# HealthCore architecture

```mermaid
flowchart LR
    A[Healthcare IT Services / CMDB] --> B[Incident intake and routing]
    B --> C[P1 resolution SLA]
    B --> D[Recurring EHR outage Problem]
    D --> E[Normal Change]
    F[Service Catalog] --> G[Flow Designer: manager approval]
    G --> H[Security review]
    H --> I[EHR Support fulfillment]
    B --> J[Operations Dashboard]
    C --> J
    D --> J
    E --> J
    I --> J
```

```mermaid
flowchart TD
    X[Fictional EHR outage] --> A{Valid demo service and marker?}
    A -- Yes --> B[Route to EHR Support]
    B --> C{Priority one?}
    C -- Yes --> D[Attach four-hour P1 resolution SLA]
    D --> E[Stop at resolution]
    B --> F{Three or more EHR outages in seven days?}
    F -- Yes --> G[Create or reuse one Problem]
    G --> H[Link affected demo incidents]
```

```mermaid
flowchart LR
    A[Problem root-cause review] --> B[Normal Change and risk plan]
    B --> C[Assess and Authorize]
    C --> D[Scheduled]
    D --> E[Simulated implementation]
    E --> F[Review]
    F --> G[Closed]
```

```mermaid
flowchart TD
    A[Submit EHR request] --> M{Manager approval}
    M -- Reject --> R[Close without task]
    M -- Approve --> S{Security approval}
    S -- Reject --> R
    S -- Approve --> F[Create one EHR Support task]
    F --> C[Close request and log demo notification]
```
