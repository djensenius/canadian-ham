---
id: TASK-65.1.1
title: Qualify integrated M1 and M5 once with unchanged audits
status: In Progress
assignee:
  - '@coordinator'
created_date: '2026-12-14T12:38:38Z'
updated_date: '2026-12-14T12:39:09Z'
labels: []
milestone: m-2
dependencies: []
parent_task_id: TASK-65.1
priority: high
type: task
ordinal: 211000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner explicitly authorized one fresh automated qualification of the integrated M1/M5 branches, including previously timed-out figure tests, with unchanged audits and no automatic retries, skips or new exceptions. Freeze main plus PR1282/1286, review the combined integration, run affected-platform merge-batch suites and the required figure plan serially, and preserve all historic failures without assuming the new pass establishes their cause. This is engineering qualification, not RC/manual/legal acceptance, upload or deployment authorization.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The exact main and integrated PR1282/1286 source pins are frozen and reviewed together; existing main content/hint fixes are preserved, no source/audit/helper/test-plan narrowing or new exceptions/skips are introduced.
- [ ] #2 Affected-platform full suites and the complete required figure plan each execute at most once under the unchanged xbuild/quiet-host/owned-device rules, with every per-test outcome, actual command/runtime/source and result artifact reconciled; any failure stops the qualification without automatic retry.
- [ ] #3 Existing failed runs remain preserved and no causal/audit-fix/hardware/manual/RC/legal/release claim is inferred from qualification; source fixes or reattempts require a separate explicit plan after failures.
- [ ] #4 Independent result review and current-head CI/Copilot gates are checked before any merge; completed owned simulators/worktrees are safely cleaned and required logs/symbols/evidence retained.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Scout target membership, combined source, current CI/review state and required full/test-plan coverage without changing source. 2. Stage exact main61b0fbe5 plus PR1282head25e6ba14 and PR1286heada4b0b5ba on a separate short-lived train; review every integration diff page and preserve main hint/body/anchor changes. 3. Run static/web/Darwin checks and one complete required figure plan via quiet-runner, then affected-platform full suites serially through xbuild; no other coordinator Apple lane during figure wait/run. 4. Reconcile all per-test results, stop at any failure, preserve original failures and no automatic retries/changes. 5. Independent evidence review, then final source/CI/Copilot checks before merging approved PRs in tested order, with owned-resource cleanup and no release action.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Owner authorization 2026-12-14 in current conversation: coordinator proposed one fresh automated qualification of integrated M1/M5, including previously timed-out figure tests, with unchanged audits/no automatic retries/no skips/no new exceptions, no manual testing/upload/deployment; owner replied Yes. This supersedes the no-new-run boundary ONLY for this specific one-pass qualification, not general retry helpers or waiver of failed findings. Previous original Code56 failures and partial counter evidence remain intact; currentmain61b0fbe5 code matchesdc3cfe78, only final evidence docs differ.
<!-- SECTION:NOTES:END -->
