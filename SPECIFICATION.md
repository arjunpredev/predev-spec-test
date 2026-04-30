# Pay Stub Vault — Test Spec

A small payroll document storage app used as a fixture for predev's
`edit_architecture(sourceDocumentPath: ...)` end-to-end test. The milestone
names below MUST round-trip verbatim through the architecture pipeline.

## Project Overview

Employees upload pay stubs (PDF). Admins review, tag, and export them.
Authentication is session-based. There is no public surface — every route
requires login.

## Tech Constraints

- Stack: Next.js (App Router) + Postgres + S3 for blob storage
- Hosting: single Render web service
- Compliance: SOC 2 — every action audit-logged

## Milestone 1: Foundation Setup

Bootstrap the Next.js app, wire Postgres + S3, and ship a deploy pipeline.

- Init repo, configure tooling
- Provision dev and prod databases
- S3 bucket + IAM role for app
- CI/CD with preview deploys

## Milestone 2: Auth & Sessions

Session-based authentication with role split (employee, admin).

- Email + password sign-in
- Session cookie, CSRF protection
- Role-based middleware
- Password reset flow

## Milestone 3: Pay Stub Upload

Employees upload PDF stubs.

- Drag-and-drop upload UI
- PDF validation + virus scan
- S3 multipart upload with presigned URLs
- Pay stub metadata extraction

## Milestone 4: Admin Review Dashboard

Admins triage uploaded stubs.

- Filterable list view (by employee, period, status)
- Inline PDF preview
- Tag and approve/reject actions
- Bulk export to CSV

## Milestone 5: Reporting & Audit Log

Compliance-grade audit trail.

- Per-action audit log with actor, target, timestamp
- Filter and export audit log to CSV
- Monthly compliance report PDF

## Milestone 6: Maintenance & Support

Ongoing ops.

- Error monitoring (Sentry)
- Uptime monitoring
- Quarterly dependency upgrades
