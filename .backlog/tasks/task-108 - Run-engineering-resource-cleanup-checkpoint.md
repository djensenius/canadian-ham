---
id: TASK-108
title: Run engineering resource cleanup checkpoint
status: In Progress
assignee:
  - '@coordinator'
created_date: '2026-12-13T14:45:05Z'
updated_date: '2026-12-13T14:54:15Z'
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
- [x] #1 Before/after inventory identifies active or dirty worktrees, evidence, retained refs and disk availability; unfamiliar or active resources are preserved.
- [x] #2 Obsolete clean checkout directories are retired only after branch refs/backup and process/evidence checks, without deleting active or unique source work.
- [x] #3 Finished task-owned simulators are removed or verified already absent; unrelated simulators and global shutdown/delete are untouched.
- [x] #4 Serialized DerivedData dry run is inspected, and only safely eligible stale candidates are deleted if any; no-eligible or blocked cases are recorded without claiming reclaimed space.
- [ ] #5 Cleanup results are recorded and reviewed without history rewrite, release archive/dSYM loss, source changes or required evidence loss.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Inventory worktrees, active process working directories, ignored test/evidence bundles, simulator ownership and disk use. 2. Preserve branch refs and a private Git bundle before retiring clean inactive checkout directories. 3. Verify completed task-owned simulators are absent, without global shutdown/delete. 4. Run serialized xbuild cleanup-derived-data --dry-run, inspect its conservative candidates and use --delete only if appropriate; record skipped/blocked entries honestly. 5. Record before/after results and protect release archives, dSYMs, active caches and all source history.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
2026-12-13 cleanup checkpoint: retired six clean inactive checkouts: pr-1080-integrate, task-101-jsdom30-evidence, train-20261208-reference, train-20261209-timer-reference, train-20261211-apple-copy and train-20261212-apple-copy. Before removal, Git status was clean, no open user-process handles/cwd were inside them, no xcresult/xcarchive/trace/DerivedData/TestResults bundles were present, and ignored non-cache .swiftpm state was copied and hash-verified privately. All six branch refs still point to original40-character SHAs; a verified incremental Git bundle and JSON manifests are retained under /Users/david/.pi/agent/artifacts/canadian-ham-cleanup/2026-12-13T14-47-22-613Z/. No branch or history was deleted. Approximately736096KiB was allocated across those checkouts before removal; filesystem free space changed23GiB to70GiB during concurrent activity, so that difference is not attributed to this cleanup alone. Active main/About/lesson/mapping/checkpoint worktrees remain.

Simulator checkpoint: the three completed TASK1.4.1-owned iPhone/TV/Vision simulator UUIDs were verified absent via read-only simctl inventory; the worker had already shut down/deleted them. No unrelated simulator or global shutdown/delete was touched. DerivedData: public xbuild cleanup-derived-data --dry-run waited for the shared build lock and exited0. WOULD DELETE0, KEEP27 (13 existing workspaces,6 missing metadata,5 ambiguous/missing workspace path components,3 shared/unrecognized). No --delete was run and no DerivedData space is claimed reclaimed. Release archives, symbols, active caches and test evidence were preserved. Full dry-run output/status retained privately in scout artifacts; no tool/source/daemon change or background deletion job.

Additional normal task checkpoint: after PR1467 merged and canonical main quick checks passed, the completed interrupted-profile checkpoint worktree canadian-ham-task-65.1-profile was removed. Its commits/branch remain in Git, private unvalidated harness artifacts remain outside the checkout, and no source/evidence was discarded. This is in addition to the six obsolete checkout removals above.
<!-- SECTION:NOTES:END -->
