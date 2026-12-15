---
id: TASK-96.2
title: 'Explanation and hint clarity: B-001'
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-08T02:40:17Z'
updated_date: '2026-12-15T00:01:13Z'
labels:
  - content
milestone: m-2
dependencies:
  - TASK-96.1
parent_task_id: TASK-96
ordinal: 181000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review the original explanations (content/explanations/b-001) and hints (content/hints/b-001) for B-001 for clarity. This depends on the M1 regulations and policies lesson task because lesson anchors and wording may change. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every explanation in content/explanations/b-001 is reviewed and clarified where needed without changing quoted official answer text
- [ ] #2 Every hint in content/hints/b-001 is reviewed; EN and FR stay equivalent, follow docs/french-style.md and never identify or eliminate answer options
- [ ] #3 Explanation and hint lesson links match the current lesson anchors
- [ ] #4 pnpm check:hints, pnpm check:schemas, pnpm check:links and pnpm test pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Use complete read-only audit d48a4bd4 on main12e7d49e as coverage evidence for all199 explanation/hint pairs and six current M1 lessons; revalidate each reported issue against actual official options and hints policy before editing. 2. Correct only confirmed original hint answer leakage in13 IDs and French colon spacing in9 fields (20 unique files with overlap); neutral single-level EN/FR topic pointers plus specific reasons only for genuine recall items where no safe second hint exists. Preserve all official bank/explanation/lesson content, IDs, anchors and metadata, existing neutral019004/005/006 hints and rationale fixes. 3. Record complete per-subsection review coverage and any rejected scout findings with reasoning. 4. Run focused hint/schema/import/link/explanation/content tests and Darwin content-swift via swift test, no Apple app suites in initial implementation. 5. Independent full-diff review, resolve feedback with targeted checks; before merge determine all affected app target resources and perform the required serialized merge-batch qualification under current policy, preserving raw failures and no automatic retries. No release action.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Complete read-only scope audit artifact: /Users/david/.pi/agent/sessions/--Users-david-Developer-canadian-ham--/subagent-artifacts/outputs/d48a4bd4-32f2-44dd-8079-b883bf68b0b8/task-96.2-full-b001-audit.md. All199 official question/explanation/hint pairs and EN/FR options checked against pinned ISED source and all six current M1 lessons; zero confirmed explanation accuracy/official-quote defects or stale links,13 reported hint leaks and9 French colon fields (2 overlap). This is audit evidence, not automated test pass or final parent completion. Existing children96.2.1/.2 preserved. Proposed minimal edits must be independently verified; no B005/held1472/blocked1434 scope.
<!-- SECTION:NOTES:END -->
