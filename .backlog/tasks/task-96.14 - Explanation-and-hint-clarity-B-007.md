---
id: TASK-96.14
title: 'Explanation and hint clarity: B-007'
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:45Z'
updated_date: '2026-12-08T21:25:31Z'
labels:
  - content
dependencies:
  - TASK-96.13
parent_task_id: TASK-96
ordinal: 193000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review the original explanations (content/explanations/b-007) and hints (content/hints/b-007) for B-007 for clarity. This depends on the M7 propagation lesson task because lesson anchors and wording may change. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every explanation in content/explanations/b-007 is reviewed and clarified where needed without changing quoted official answer text
- [ ] #2 Every hint in content/hints/b-007 is reviewed; EN and FR stay equivalent, follow docs/french-style.md and never identify or eliminate answer options
- [ ] #3 Explanation and hint lesson links match the current lesson anchors
- [ ] #4 pnpm check:hints, pnpm check:schemas, pnpm check:links and pnpm test pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read teaching, review, French and hint guides; inspect all 87 B-007 explanations and 87 bilingual hints against official EN/FR questions and choices and the updated L-007-01 (001-003), L-007-02 (004-006) and L-007-03 (007-008) lessons. 2. Clarify original explanation prose (correct-answer reasoning and technically accurate distractor notes) without changing quoted official text, sourceIndex format, citations or parser delimiters; keep English-only fallback. 3. Fix hint leakage (including both levels of B-007-006-005), EN/FR equivalence, French typography and lesson-link relevance; use neutral single-level pointers with singleLevelReason where a progressive hint would leak. 4. Run focused B-007 explanation/hint checks plus pnpm typecheck, test, check:schemas, check:hints (+self-test), check:links, import:check and lesson originality; no Apple lanes (coordinator's iOS merge-batch suite active).
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Owner decision (via coordinator, 2026-12-08): B-001 and B-003 to B-008 explanations remain English-only with the existing fallback for now (fr:null; no translation or parser change). Hints must stay equivalent in EN and FR.
<!-- SECTION:NOTES:END -->
