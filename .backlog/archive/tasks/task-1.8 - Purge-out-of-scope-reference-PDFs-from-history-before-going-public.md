---
id: TASK-1.8
title: Purge out-of-scope reference PDFs from history before going public
status: To Do
assignee: []
created_date: '2026-10-02T15:27:00Z'
updated_date: '2026-12-13T02:46:40Z'
labels:
  - licensing
  - release
  - owner-canceled
milestone: m-0
dependencies:
  - TASK-1.1
parent_task_id: TASK-1
priority: high
ordinal: 54000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: the ISED request submitted on 2026-10-02 deliberately left out the Basic reference sheets (reference PDFs), but the English Basic reference PDFs are committed under content/sources/ised/basic-2025-07-15/ for private development. The public-release gate requires the repository history to hold nothing outside the recorded permission scope, so even if ISED grants everything requested, making the repo public would publish those PDFs. Remove them from history (git filter-repo) or publish from a fresh repository, as the gate's contingency allows, before task-1.7.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 The reference PDFs and any other ISED artifact outside the recorded permission scope are absent from every commit of the repository that will be made public, verified by a history scan (e.g. git log --all -- <paths> and a blob-hash search)
- [ ] #2 The source manifest, SHA256SUMS and docs no longer reference the removed files, and pnpm import:check, pnpm check:links and the content checks pass
- [ ] #3 The chosen method (filter-repo or fresh repo) and its verification are recorded in docs/content-licensing.md and the release checklist
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
TASK-87 2026-11-03: owner steps and evidence format for this task are indexed in docs/release/owner-gates.md (Sitting 1: owner decisions; method choice and approval). The guide restates and links these criteria without changing them.

CANCELED by owner decision 2026-12-13 (decision-1; recorded by TASK-102): HISTORY PURGE CANCELED. The owner chose to keep repository history intact. No git filter-repo purge, fresh repository or force-push was authorized or performed, and none of the three acceptance criteria was done or checked. The English Basic reference PDFs under content/sources/ised/basic-2025-07-15/ remain in history and the owner accepts that risk; the 2026-10-02 request did not include them, and this cancellation does not widen the recorded permission scope or approve public release. Repository visibility was not changed. Archived as canceled (not Done) so it is not mistaken for completed work; TASK-1.7 no longer depends on it.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Canceled, not completed: the owner rejected the history purge and chose to keep history intact (decision-1, 2026-12-13). Nothing was purged, rewritten or force-pushed; the reference PDFs remain in history as an owner-accepted risk. See docs/release/readiness.md.
<!-- SECTION:FINAL_SUMMARY:END -->
