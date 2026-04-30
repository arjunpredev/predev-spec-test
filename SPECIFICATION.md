# Pay Stub Vault — Test Spec

A small payroll document storage app used as a fixture for predev's
`edit_architecture(sourceDocumentPath: ...)` end-to-end test. The milestone
names AND hour estimates below MUST round-trip verbatim through the
architecture pipeline.

## Project Overview

Employees upload pay stubs (PDF). Admins review, tag, and export them.
Authentication is session-based. There is no public surface — every route
requires login.

## Tech Constraints

- Stack: Next.js (App Router) + Postgres + S3 for blob storage
- Hosting: single Render web service
- Compliance: SOC 2 — every action audit-logged

## Project Timeline & Milestones

**Total Estimated Hours: 50**

---

## Milestone 1: Foundation Setup
**Estimated: 6 hours**

Bootstrap the Next.js app, wire Postgres + S3, and ship a deploy pipeline.

### Story 1.1: Init Repo & Tooling
**Complexity:** S (1 hour)

### Story 1.2: Provision Databases
**Complexity:** S (1 hour)

### Story 1.3: S3 Bucket & IAM
**Complexity:** M (2 hours)

### Story 1.4: CI/CD with Preview Deploys
**Complexity:** M (2 hours)

---

## Milestone 2: Auth & Sessions
**Estimated: 8 hours**

Session-based authentication with role split (employee, admin).

### Story 2.1: Email + Password Sign-In
**Complexity:** M (2 hours)

### Story 2.2: Session Cookie + CSRF
**Complexity:** M (2 hours)

### Story 2.3: Role-Based Middleware
**Complexity:** M (2 hours)

### Story 2.4: Password Reset Flow
**Complexity:** M (2 hours)

---

## Milestone 3: Pay Stub Upload
**Estimated: 10 hours**

Employees upload PDF stubs.

### Story 3.1: Drag-and-Drop Upload UI
**Complexity:** M (2 hours)

### Story 3.2: PDF Validation + Virus Scan
**Complexity:** M (3 hours)

### Story 3.3: S3 Multipart Upload (Presigned URLs)
**Complexity:** M (3 hours)

### Story 3.4: Pay Stub Metadata Extraction
**Complexity:** M (2 hours)

---

## Milestone 4: Admin Review Dashboard
**Estimated: 12 hours**

Admins triage uploaded stubs.

### Story 4.1: Filterable List View
**Complexity:** L (4 hours)

### Story 4.2: Inline PDF Preview
**Complexity:** M (2 hours)

### Story 4.3: Tag and Approve/Reject Actions
**Complexity:** M (3 hours)

### Story 4.4: Bulk Export to CSV
**Complexity:** M (3 hours)

---

## Milestone 5: Reporting & Audit Log
**Estimated: 8 hours**

Compliance-grade audit trail.

### Story 5.1: Per-Action Audit Log
**Complexity:** M (3 hours)

### Story 5.2: Filter and Export Audit Log
**Complexity:** M (2 hours)

### Story 5.3: Monthly Compliance Report PDF
**Complexity:** M (3 hours)

---

## Milestone 6: Maintenance & Support
**Estimated: 6 hours**

Ongoing ops.

### Story 6.1: Error Monitoring (Sentry)
**Complexity:** S (1 hour)

### Story 6.2: Uptime Monitoring
**Complexity:** S (1 hour)

### Story 6.3: Quarterly Dependency Upgrades
**Complexity:** L (4 hours)
