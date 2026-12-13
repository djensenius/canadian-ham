---
id: TASK-104
title: >-
  Track recurrence of duplicate GitHub mirror issues (backlog-sync root fix is
  external)
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-13T02:44:46Z'
updated_date: '2026-12-13T05:35:55Z'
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
- [x] #1 The state of djensenius/backlog-sync#114 (open, fixed or superseded) is recorded read-only, together with the sync version this repository's launchd job runs
- [x] #2 Current duplicates are measured read-only with the TASK-83 planner approach and the result is recorded in the task notes
- [ ] #3 A repair run, if needed, happens only after explicit owner authorization and reuses the TASK-83 dry-run/verify/resumable procedure; no other backlog-sync change is made from this repository, and until then Backlog.md stays the source of truth over mirrored issue statuses
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Record read-only evidence for AC1 (upstream #114 state, sync version run by the configured launchd job) from the 2026-12-13 read-only scout.
2. Record read-only duplicate counts for AC2 using the exact first-line marker method from TASK-83.
3. Check AC1 and AC2 only. Leave AC3 unchecked and the task In Progress, blocked on the external root fix or an owner-authorized repair.
4. Make no repair, Project change, sync invocation, install/update or external-repository change. Validate with backlog doctor, task readback and git diff.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
AC1 evidence (read-only, collected 2026-12-13):
- djensenius/backlog-sync#114 ("Guard against mass re-creation of mirror issues when the issue listing is incomplete") is OPEN; last updated 2026-11-03.
- The configured launchd job (label com.djensenius.canadian-ham.backlog-sync) runs /opt/homebrew/bin/backlog-sync, which resolves to Homebrew Cellar backlog-sync 0.1.0: commit 0eca8d7caf8d727f2bbc54c54c14bd9607388f6d, built 2026-10-02. This predates the #114 guard. Only the safe --version option was run. No environment values, credentials, script contents or private plist fields are recorded here.

AC2 evidence (read-only; snapshot, not transactional; GitHub data can change between page requests):
- Method: TASK-83 planner approach, grouping by the exact first-line marker <!-- backlog:task-N --> and never by title.
- Issues: REST state=all, 15 pages, 1,211 issues (pull requests excluded). The Search API total for repo:djensenius/canadian-ham is:issue was also 1,211 (incomplete_results=false). Marked issues form 105 marker groups; 95 groups are duplicated, with 134 surplus copies (229 issues in those groups).
- Project #8: GraphQL cursor pagination, 6 pages, 530 items, matching totalCount=530. Marked items form the same 105 groups; 95 are duplicated, with 134 surplus items (229 items in those groups).
- 972 issues carry no exact first-line marker. They are excluded: no title-based duplicate guesses were made. Retired duplicates and legacy issues may be unmarked, per TASK-83.

Status and boundary: AC3 stays unchecked and the task stays In Progress, Blocked: waiting on the external root fix (backlog-sync#114, open) or an explicit owner-authorized repair that reuses the TASK-83 dry-run/count-check/paced resumable/verify procedure. No repair, issue close, Project edit, sync run, daemon action, tool install/update or external-repo change was made. Until then Backlog.md remains the source of truth over mirrored issue statuses. This board noise is NOT a v1 app-release prerequisite: nothing here establishes that the app release depends on it, and no owner-proof request was added.

Coordinator review APPROVE WITH NOTES on7480f598eb2235e9978b8e69c2dc3ccce807d76f, complete1-page diff/log reviewed. Precision: issue and Project inventories each also form105 exact-marker groups; equal counts do not claim task-ID membership sets were independently compared. Upstream#114 remainsopen, so the configured0.1.0 build does not contain the proposed guard (not a claim an implemented guard exists). Snapshot complete-pagination arithmetic retained; unmarked972 issues excluded. AC3 unchecked, repair not performed or authorized, task stays InProgress/blockedexternal. Not a v1app-release prerequisite.
<!-- SECTION:NOTES:END -->
