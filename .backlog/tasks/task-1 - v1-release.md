---
id: TASK-1
title: v1 release
status: To Do
assignee: []
created_date: '2026-10-01T02:26:00Z'
updated_date: '2026-12-13T02:56:43Z'
labels:
  - release
  - epic
milestone: m-0
dependencies: []
priority: high
ordinal: 1000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Umbrella task for everything required to publicly release the static web app and the Apple apps. Public release, deployment, distribution and making the repo public are all gated on written ISED permission (see the permission subtask). Release procedures live in docs/content-licensing.md, docs/accessibility.md, docs/privacy.md and docs/apple-offline-smoke-test.md.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 All v1 release subtasks are Done
- [ ] #2 The web app is deployed and both Apple app builds have passed the release candidate pass
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
TASK-102 2026-12-13 (decision-1): TASK-1.1 closed on owner attestation, TASK-1.8 canceled (history kept), manual device checks waived; see docs/release/readiness.md. TASK-1 stays To Do: TASK-1.2, 1.3, 1.4, 1.6 and 1.7 remain, the release-candidate pass and web deployment have not happened, and deployment is technically blocked until TASK-103 aligns the permission gate. Milestone m-0 is now "Release qualification and delivery".
<!-- SECTION:NOTES:END -->
