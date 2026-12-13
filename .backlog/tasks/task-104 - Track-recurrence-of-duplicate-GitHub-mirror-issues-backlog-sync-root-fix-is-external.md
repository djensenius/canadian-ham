---
id: TASK-104
title: >-
  Track recurrence of duplicate GitHub mirror issues (backlog-sync root fix is
  external)
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-13T02:44:46Z'
updated_date: '2026-12-13T05:33:20Z'
labels:
  - tooling
  - github
milestone: m-2
dependencies:
  - TASK-83
references:
  - https://github.com/djensenius/backlog-sync/issues/114
priority: low
ordinal: 206000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
TASK-83 repaired the duplicate GitHub issues and Project #8 items on 2026-11-03 and filed the root-cause guard as djensenius/backlog-sync#114. The coordinator reports that duplicate mirror issues and stale mirrored statuses have recurred (not re-measured in this repository by TASK-102), which makes the board noisy. The root fix (mass-creation guard, completeness check, pre-create marker search) belongs in the external djensenius/backlog-sync repository, not in this one. This task is bounded by that repository boundary: it tracks the recurrence and any authorized repair here; it must not mass-close issues, edit the Project, or change backlog-sync from this repository without separate explicit authorization.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The state of djensenius/backlog-sync#114 (open, fixed or superseded) is recorded read-only, together with the sync version this repository's launchd job runs
- [ ] #2 Current duplicates are measured read-only with the TASK-83 planner approach and the result is recorded in the task notes
- [ ] #3 A repair run, if needed, happens only after explicit owner authorization and reuses the TASK-83 dry-run/verify/resumable procedure; no other backlog-sync change is made from this repository, and until then Backlog.md stays the source of truth over mirrored issue statuses
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Record read-only evidence for AC1 (upstream #114 state, sync version run by the configured launchd job) from the 2026-12-13 read-only scout.
2. Record read-only duplicate counts for AC2 using the exact first-line marker method from TASK-83.
3. Check AC1 and AC2 only. Leave AC3 unchecked and the task In Progress, blocked on the external root fix or an owner-authorized repair.
4. Make no repair, Project change, sync invocation, install/update or external-repository change. Validate with backlog doctor, task readback and git diff.
<!-- SECTION:PLAN:END -->
