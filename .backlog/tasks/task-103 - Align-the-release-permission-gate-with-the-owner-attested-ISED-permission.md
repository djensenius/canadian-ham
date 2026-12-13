---
id: TASK-103
title: Align the release-permission gate with the owner-attested ISED permission
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-13T02:44:36Z'
updated_date: '2026-12-13T03:27:52Z'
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
The owner accepted their ISED permission confirmation without a reference number, date or scope (decision-1, 2026-12-13; TASK-1.1 closed on owner attestation). The owner's attestation is accepted as sufficient for the old proof gate: this task must not ask the owner for a reference number, date, scope or other new proof, and must not invent any permission metadata. scripts/check-release-permission.mjs and its self-test, which .github/workflows/deploy-web.yml runs before any deployment, still require a granted status, reference number, ISO date, scope, covered artifacts, evidence location and a cleared review in docs/content-licensing.md, so the deployment workflow still fails closed and deployment stays technically blocked until this task lands. Closing TASK-1.1 does not enable deployment.

Beyond the checker, other release prose still conflicts with or is silent about the attestation: the public-release gate section and permission-record rules in docs/content-licensing.md, the "Release review status" field (currently "Blocked until reference number/date/scope are recorded ... and the scope covers the official reference sheet"), and decision 2A (public release stays blocked until written permission covers the official reference sheet; the official sheet is excluded from public/default web and Apple builds). The attestation is accepted, but it is not new permission metadata and does not establish reference-sheet, Advanced-bank or public-distribution scope; no blanket reference-sheet or public-distribution authorization may be inferred. This task gives those items a tracked disposition so there is no hidden deadlock: the owner's trust is sufficient for the old proof gate, and the reference-sheet and public-distribution conditions are resolved only by an explicit owner decision recorded here.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 A design decision records how an owner attestation (owner, date, explicit statement that no reference number, date or scope was supplied) is represented in the permission record and accepted by the checker, without fabricating permission details, asking the owner for new proof, or treating the attestation as written permission scope
- [ ] #2 An explicit owner decision, recorded in Backlog and docs/content-licensing.md, states how the public-release gate prose, the Release review status field and decision 2A (official reference sheet) apply given the attestation, and states that the official reference sheet stays excluded from public/default web and Apple builds unless the owner separately and explicitly decides otherwise
- [ ] #3 scripts/check-release-permission.mjs, its embedded self-test and docs/content-licensing.md are updated so a valid owner-attestation record passes, while pending, partial, malformed or unattested records still fail closed, with new negative and positive self-test cases and no change to the official-reference-sheet build exclusions
- [ ] #4 Deployment stays gated by the other release gates, no workflow is triggered, no deployment, upload, submission or visibility change is performed, and docs/release/web-deploy.md, docs/release/release-checklist.md and docs/release/readiness.md describe the final gate behaviour and the release-review action
- [ ] #5 The change is independently reviewed and passes node scripts/check-release-permission.mjs --self-test, pnpm test and pnpm check:links
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Research (done): checker accepts only written-grant fields; decision-1 supplies owner attestation (owner, 2026-12-13, no reference/date/scope/evidence).
2. Add explicit Permission basis (written-permission | owner-attestation) to the permission record; absent basis keeps the legacy written path. Attestation basis requires a strict structured Owner attestation row (attested by = Permission holder, accepted decision-1, decision date 2026-12-13, explicit statement), exact unknown-metadata sentinels for reference/date/scope/evidence, "Not established by attestation" for artifacts/app-data/official-sheet coverage, and a non-granted status; Release review status stays independent and must be Cleared.
3. Add positive and negative self-tests, including live-record invariant (live record keeps review Blocked so the real gate fails closed).
4. Update docs/content-licensing.md (record, gate prose, 2A, release checklist), web-deploy, release-checklist, readiness and decision-2 to describe exact behaviour; no workflow, sheet switch or build exclusion changes.
5. Run self-test, pnpm test, pnpm check:links, guard checks; record evidence, check ACs, commit.
<!-- SECTION:PLAN:END -->
