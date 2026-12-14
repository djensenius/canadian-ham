---
id: TASK-65.1.1
title: Qualify integrated M1 and M5 once with unchanged audits
status: To Do
assignee:
  - '@coordinator'
created_date: '2026-12-14T12:38:38Z'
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
