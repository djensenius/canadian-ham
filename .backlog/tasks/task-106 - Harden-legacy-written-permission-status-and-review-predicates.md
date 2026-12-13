---
id: TASK-106
title: Harden legacy written-permission status and review predicates
status: To Do
assignee: []
created_date: '2026-12-13T05:22:04Z'
labels:
  - release
  - tooling
milestone: m-1
dependencies:
  - TASK-103
priority: low
type: chore
ordinal: 208000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
TASK-103 review found pre-existing legacy written-mode status/review predicates that accept hidden negation (for example an invisible character inside revoked). The live owner-attestation path uses exact attestation and strict action-bound review and is not affected. Track this unchanged-code observation separately rather than widening the current owner-attestation change or asking the owner for new proof.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Document the legacy written grant-note and release-review hidden-negation cases with failing regressions and genuine visible written-record positive controls.
- [ ] #2 Harden those predicates under an explicit supported syntax/visible-text contract without weakening the live exact owner-attestation or action-bound release-review rules, fabricating permission metadata or requiring new owner proof.
- [ ] #3 Relevant self-tests and links pass, the live uncleared review still blocks release, and no deployment/upload/workflow/visibility/history action is performed.
<!-- AC:END -->
