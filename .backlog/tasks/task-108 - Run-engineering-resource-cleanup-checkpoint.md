---
id: TASK-108
title: Run engineering resource cleanup checkpoint
status: In Progress
assignee:
  - '@coordinator'
created_date: '2026-12-13T14:45:05Z'
labels:
  - tooling
  - cleanup
  - apple
milestone: m-2
dependencies: []
priority: medium
type: chore
ordinal: 209000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner requested regular cleanup of obsolete worktrees, owned simulators and old DerivedData. Inventory and retire only inactive, safely recoverable resources while preserving active product work, unique commits, test evidence, release archives and symbols. This task records the current checkpoint; future task/merge checkpoints follow the same saved preference without installing any background deletion job.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Before/after inventory identifies active or dirty worktrees, evidence, retained refs and disk availability; unfamiliar or active resources are preserved.
- [ ] #2 Obsolete clean checkout directories are retired only after branch refs/backup and process/evidence checks, without deleting active or unique source work.
- [ ] #3 Finished task-owned simulators are removed or verified already absent; unrelated simulators and global shutdown/delete are untouched.
- [ ] #4 Serialized DerivedData dry run is inspected, and only safely eligible stale candidates are deleted if any; no-eligible or blocked cases are recorded without claiming reclaimed space.
- [ ] #5 Cleanup results are recorded and reviewed without history rewrite, release archive/dSYM loss, source changes or required evidence loss.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Inventory worktrees, active process working directories, ignored test/evidence bundles, simulator ownership and disk use. 2. Preserve branch refs and a private Git bundle before retiring clean inactive checkout directories. 3. Verify completed task-owned simulators are absent, without global shutdown/delete. 4. Run serialized xbuild cleanup-derived-data --dry-run, inspect its conservative candidates and use --delete only if appropriate; record skipped/blocked entries honestly. 5. Record before/after results and protect release archives, dSYMs, active caches and all source history.
<!-- SECTION:PLAN:END -->
