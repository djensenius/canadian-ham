---
id: TASK-103
title: Align the release-permission gate with the owner-attested ISED permission
status: To Do
assignee: []
created_date: '2026-12-13T02:44:36Z'
labels:
  - release
  - tooling
milestone: m-2
dependencies: []
priority: high
ordinal: 205000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The owner accepted their ISED permission confirmation without a reference number, date or scope (decision-1, 2026-12-13; TASK-1.1 closed as owner attestation). scripts/check-release-permission.mjs and its self-test, which .github/workflows/deploy-web.yml runs before any deployment, still require a granted status, reference number, ISO date, scope, covered artifacts, evidence location and a cleared review in docs/content-licensing.md. TASK-102 deliberately left that executable gate and the permission-record table unchanged, so the web deployment workflow still fails closed and deployment stays technically blocked until this task lands. Closing TASK-1.1 does not enable deployment.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A design decision records how an owner attestation (owner, date, explicit statement that no reference number, date or scope was supplied) is represented in the permission record and accepted by the checker, without fabricating permission details or treating the attestation as written permission scope
- [ ] #2 scripts/check-release-permission.mjs, its embedded self-test and docs/content-licensing.md are updated so a valid owner-attestation record passes, while pending, partial, malformed or unattested records still fail closed, with new negative and positive self-test cases
- [ ] #3 Deployment stays gated by the other release gates, no workflow is triggered, no deployment, upload or visibility change is performed, and docs/release/web-deploy.md and docs/release/readiness.md describe the final gate behaviour
- [ ] #4 The change is independently reviewed and passes node scripts/check-release-permission.mjs --self-test, pnpm test and pnpm check:links
<!-- AC:END -->
