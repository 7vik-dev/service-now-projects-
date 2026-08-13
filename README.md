# 🏥 HealthCore Healthcare ITSM

> A healthcare-focused IT Service Management platform built on **ServiceNow** to automate IT operations, improve incident resolution, manage service requests, control infrastructure changes, and monitor service-level performance.

![ServiceNow](https://img.shields.io/badge/ServiceNow-ITSM-blue)
![ITIL](https://img.shields.io/badge/Framework-ITIL-green)
![JavaScript](https://img.shields.io/badge/Language-JavaScript-yellow)
![Status](https://img.shields.io/badge/Status-In%20Development-orange)

---

## 📌 Overview

**HealthCore Healthcare ITSM** is a ServiceNow-based IT Service Management solution designed around the operational requirements of healthcare organizations.

Healthcare environments depend on highly available systems such as:

* Electronic Health Records (EHR)
* Patient Portals
* Pharmacy Management Systems
* PACS / Medical Imaging Systems
* Clinical Applications
* Hospital Network Infrastructure

An outage or service disruption can directly affect clinical operations.

This project demonstrates how ServiceNow ITSM capabilities can be used to manage these incidents while maintaining structured ITIL-aligned processes.

---

## 🎯 Project Objectives

The primary objectives of this project are to:

* Centralize healthcare IT incident management
* Implement structured Problem Management
* Control infrastructure and application changes
* Provide a self-service Service Catalog
* Automate approvals and fulfillment using Flow Designer
* Monitor SLA compliance
* Improve IT service visibility through reports and dashboards
* Demonstrate ServiceNow scripting and platform configuration
* Apply ITIL concepts to a healthcare IT environment

---

## 🏗️ Architecture

```text
                         HEALTHCORE HEALTHCARE
                                  │
                                  ▼
                         SERVICE NOW PLATFORM
                                  │
              ┌───────────────────┼───────────────────┐
              │                   │                   │
              ▼                   ▼                   ▼
         INCIDENT             PROBLEM              CHANGE
        MANAGEMENT           MANAGEMENT           MANAGEMENT
              │                   │                   │
              └───────────────────┼───────────────────┘
                                  │
                                  ▼
                          SERVICE CATALOG
                                  │
                                  ▼
                           FLOW DESIGNER
                                  │
                         ┌────────┴────────┐
                         ▼                 ▼
                    APPROVALS          AUTOMATION
                         │                 │
                         └────────┬────────┘
                                  ▼
                                SLA
                                  │
                                  ▼
                         REPORTS & DASHBOARDS
```

---

## 🧩 Core Modules

### 1. Incident Management

Incident Management handles interruptions and degradation of healthcare IT services.

Example incidents:

* EHR application unavailable
* Patient portal outage
* Pharmacy application failure
* PACS connectivity issue
* Hospital network outage
* Clinical application authentication failure

Example incident:

```text
Short Description:
EHR application unavailable for Emergency Department

Impact:
High

Urgency:
High

Priority:
Critical

Assignment Group:
EHR Support
```

### Incident Lifecycle

```text
New
 ↓
Assignment
 ↓
Investigation
 ↓
In Progress
 ↓
Resolution
 ↓
Resolved
 ↓
Closed
```

---

### 2. Problem Management

Problem Management is used to identify and eliminate the underlying root causes of recurring incidents.

Example:

```text
INC001
EHR unavailable
       │
INC002 ├──→ Recurring EHR outages
       │
INC003
       │
       ▼
     PROBLEM
       │
       ▼
Root Cause Analysis
       │
       ▼
Permanent Fix
       │
       ▼
CHANGE REQUEST
```

Example problem:

```text
Problem:
Recurring EHR application outages

Impact:
Clinical operations

Investigation:
Application server configuration and resource utilization
```

---

### 3. Change Management

Change Management provides controlled implementation of infrastructure and application changes.

Example:

```text
Change Request
      │
      ▼
Risk Assessment
      │
      ▼
Approval
      │
      ▼
Implementation
      │
      ▼
Validation
      │
      ▼
Successful Change
      │
      ▼
Closure
```

Example healthcare change:

```text
EHR Application Server Configuration Update
```

Change types can include:

* Standard Change
* Normal Change
* Emergency Change

---

### 4. Service Catalog

The Service Catalog provides a self-service interface for healthcare employees to request IT services.

Example catalog items:

| Catalog Item                | Purpose                        |
| --------------------------- | ------------------------------ |
| EHR Access Request          | Request access to EHR          |
| VPN Access                  | Request remote access          |
| Software Installation       | Request approved software      |
| Hardware Request            | Request IT equipment           |
| Patient Portal Access       | Request application access     |
| Clinical Application Access | Request clinical system access |

---

## 🔄 EHR Access Request Workflow

Example:

```text
Employee
   │
   ▼
EHR Access Request
   │
   ▼
Manager Approval
   │
   ├── Rejected → Request Closed
   │
   ▼
Security Approval
   │
   ├── Rejected → Request Closed
   │
   ▼
EHR Support
   │
   ▼
Access Provisioning
   │
   ▼
Requester Notification
   │
   ▼
Completed
```

---

## ⚙️ Flow Designer

Flow Designer is used to automate business processes without requiring every workflow step to be manually handled.

Example flow:

```text
Trigger
  │
  ▼
EHR Access Request Submitted
  │
  ▼
Retrieve Request Information
  │
  ▼
Manager Approval
  │
  ▼
Security Approval
  │
  ▼
Create Fulfillment Task
  │
  ▼
Assign EHR Support
  │
  ▼
Notify Requester
  │
  ▼
Complete Request
```

### Automation Goals

* Reduce manual processing
* Standardize approvals
* Reduce fulfillment time
* Improve traceability
* Reduce human error

---

## ⏱️ SLA Management

Service Level Agreements are used to monitor response and resolution commitments.

Example:

### P1 Healthcare Incident Resolution SLA

```text
Table:
Incident

Priority:
1 - Critical

Duration:
4 Hours

Start:
Incident becomes active and meets SLA conditions

Stop:
Incident is resolved
```

Example lifecycle:

```text
Critical Incident Created
        │
        ▼
     SLA Starts
        │
        ▼
   Timer Running
        │
        ▼
   Engineer Works
        │
        ▼
     Resolved
        │
        ▼
     SLA Stops
```

SLA metrics can be used to monitor:

* SLA compliance
* SLA breaches
* Response time
* Resolution time
* Average resolution time

---

# 🏥 Healthcare-Specific Configuration

The platform is designed around healthcare IT scenarios.

Potential healthcare-specific attributes include:

### Healthcare Service

```text
EHR
Patient Portal
Pharmacy System
PACS
Clinical Applications
Hospital Network
```

### Clinical Impact

```text
No Patient Impact
Low
Moderate
Critical
```

### Affected Department

```text
Emergency Department
ICU
Radiology
Pharmacy
Laboratory
Administration
```

These attributes allow IT teams to prioritize incidents based on operational and clinical impact.

---

# 👥 Assignment Groups

The project uses specialized IT support teams.

```text
Healthcare IT Operations
EHR Support
Clinical Applications
Healthcare Infrastructure
Security Operations
```

Example:

```text
EHR outage
    ↓
EHR Support

Network outage
    ↓
Healthcare Infrastructure

Security incident
    ↓
Security Operations
```

---

# 💻 ServiceNow Technologies

## Platform

* ServiceNow
* ServiceNow ITSM
* ServiceNow PDI

## ITSM

* Incident Management
* Problem Management
* Change Management
* Service Catalog
* SLA Management

## Automation

* Flow Designer
* Approvals
* Notifications
* Automated task assignment

## Development

* JavaScript
* Glide API
* Business Rules
* Client Scripts
* UI Policies
* Script Includes

## Integration

* REST APIs
* JSON
* ServiceNow Integration capabilities

## Configuration & Data

* CMDB
* Configuration Items
* Reports
* Dashboards

## Methodology

* ITIL Fundamentals
* Agile / Scrum

---

# 🛠️ ServiceNow Configuration

The project is built using native ServiceNow platform capabilities wherever possible.

### Core tables

```text
Incident
Problem
Change Request
Service Catalog
Request / Requested Item
Task
CMDB Configuration Items
SLA
```

### Development components

```text
Business Rules
Client Scripts
UI Policies
Script Includes
Flow Designer
Notifications
SLA Definitions
Reports
Dashboards
```

---

# 🔐 Security Considerations

Healthcare environments require careful handling of sensitive information.

This project is designed as a demonstration environment and does **not** contain real patient information.

Security considerations include:

* Role-based access control
* Least-privilege access
* Separation of requester and fulfiller permissions
* Auditability
* Controlled change management
* Avoiding sensitive information in incident descriptions
* Protecting API credentials
* No real patient data in the development environment

> ⚠️ This project is a ServiceNow PDI demonstration and is not intended to process real PHI/PII.

---

# 🧪 Testing

The platform is tested using realistic healthcare IT scenarios.

## Test Case 1 — Critical EHR Outage

```text
Input:
EHR application becomes unavailable.

Expected:
Incident created with high impact and urgency.

Expected Result:
Incident is assigned to EHR Support and SLA begins.
```

---

## Test Case 2 — Recurring EHR Incident

```text
Input:
Multiple EHR outages occur.

Expected:
Recurring incidents are identified.

Expected Result:
Problem record is created for root-cause investigation.
```

---

## Test Case 3 — EHR Configuration Change

```text
Input:
Root cause requires server configuration modification.

Expected:
Change request is created.

Expected Result:
Change follows approval and implementation lifecycle.
```

---

## Test Case 4 — EHR Access Request

```text
Input:
Employee submits EHR access request.

Expected:
Manager approval is triggered.

Expected Result:
Approved request moves to Security and EHR Support.
```

---

## Test Case 5 — SLA

```text
Input:
P1 incident is created.

Expected:
P1 SLA starts.

Expected Result:
SLA stops when incident is resolved.
```

---

# 📊 Reports & Dashboards

Planned dashboard metrics include:

```text
Open Incidents
Critical Incidents
SLA Compliance
SLA Breaches
Average Resolution Time
Incidents by Assignment Group
Incidents by Healthcare Service
Problems by Service
Change Success Rate
Open Service Requests
```

Example dashboard:

```text
┌─────────────────────────────────────────────┐
│        HEALTHCARE IT OPERATIONS             │
├────────────┬────────────┬───────────────────┤
│ Open       │ Critical   │ SLA Compliance    │
│ Incidents  │ Incidents  │                   │
│    127     │     8      │      96.4%        │
├────────────┴────────────┴───────────────────┤
│                                             │
│       Incidents by Healthcare Service       │
│                                             │
├─────────────────────────────────────────────┤
│                                             │
│       SLA Breaches / Resolution Time        │
│                                             │
└─────────────────────────────────────────────┘
```

---

# 📸 Screenshots

Screenshots will be added as the implementation progresses.

Recommended screenshots:

```text
screenshots/
├── application/
│   └── healthcore-app.png
│
├── incidents/
│   ├── incident-form.png
│   └── incident-list.png
│
├── problems/
│   └── problem-record.png
│
├── changes/
│   └── change-request.png
│
├── service-catalog/
│   ├── catalog.png
│   └── ehr-access-request.png
│
├── flow-designer/
│   └── ehr-access-flow.png
│
├── sla/
│   ├── sla-definition.png
│   └── sla-timer.png
│
└── dashboards/
    └── healthcare-dashboard.png
```

---

# 🎥 Demo

A short demonstration video will show:

```text
1. HealthCore application
2. Incident creation
3. Incident assignment
4. Problem creation
5. Change request
6. Service Catalog request
7. Flow Designer automation
8. Approval workflow
9. SLA tracking
10. Reports and dashboards
```

Demo video:

> Coming soon

---

# 📁 Repository Structure

```text
healthcore-healthcare-itsm/
│
├── README.md
│
├── architecture/
│   ├── system-architecture.png
│   ├── incident-workflow.png
│   ├── change-workflow.png
│   └── catalog-workflow.png
│
├── configuration/
│   ├── incident.md
│   ├── problem.md
│   ├── change.md
│   ├── service-catalog.md
│   ├── flow-designer.md
│   └── sla.md
│
├── scripts/
│   ├── business-rules/
│   ├── client-scripts/
│   ├── script-includes/
│   └── ui-policies/
│
├── integrations/
│   ├── README.md
│   ├── rest-api.md
│   ├── request-example.json
│   └── response-example.json
│
├── test-cases/
│   ├── incident-tests.md
│   ├── catalog-tests.md
│   ├── flow-tests.md
│   └── sla-tests.md
│
├── screenshots/
│   ├── application/
│   ├── incidents/
│   ├── problems/
│   ├── changes/
│   ├── service-catalog/
│   ├── flow-designer/
│   ├── sla/
│   └── dashboards/
│
└── demo/
    └── demo-video.md
```

---

# 🚀 Future Enhancements

Planned improvements:

* [ ] Healthcare CMDB implementation
* [ ] REST API integration
* [ ] Integration Hub
* [ ] MID Server demonstration
* [ ] ServiceNow Discovery concepts
* [ ] CSDM-aligned service modeling
* [ ] Performance Analytics
* [ ] Advanced healthcare dashboards
* [ ] Automated incident creation from monitoring system
* [ ] Knowledge Management integration
* [ ] Automated notification framework

---

# 📚 Skills Demonstrated

This project demonstrates practical knowledge of:

```text
ServiceNow ITSM
Incident Management
Problem Management
Change Management
Service Catalog
Flow Designer
SLA Management
Business Rules
Client Scripts
UI Policies
Script Includes
JavaScript
Glide API
REST APIs
CMDB
Reports & Dashboards
ITIL
Agile / Scrum
Healthcare IT Operations
```

---

# 👨‍💻 Project Status

**Status:** 🚧 In Development

This project is being developed and tested in a **ServiceNow Personal Developer Instance (PDI)**.

Features will be marked as completed as they are implemented and tested.

---

# ⚠️ Disclaimer

This is an educational and portfolio project.

It is not affiliated with or endorsed by ServiceNow, CitiusTech, or any healthcare organization.

No real patient information, PHI, PII, credentials, production data, or confidential information is used in this project.

---

## ⭐ Author

**Gajji Sathvik**

Cybersecurity & Digital Forensics | ServiceNow | ITSM | Security

---

If you found this project useful, consider giving the repository a ⭐.
