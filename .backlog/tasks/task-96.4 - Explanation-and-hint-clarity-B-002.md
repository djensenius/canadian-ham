---
id: TASK-96.4
title: 'Explanation and hint clarity: B-002'
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:21Z'
updated_date: '2026-12-08T19:27:27Z'
labels:
  - content
dependencies:
  - TASK-96.3
parent_task_id: TASK-96
ordinal: 183000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review the original explanations (content/explanations/b-002) and hints (content/hints/b-002) for B-002 for clarity. This depends on the M2 operating procedures lesson task because lesson anchors and wording may change. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every explanation in content/explanations/b-002 is reviewed and clarified where needed without changing quoted official answer text
- [ ] #2 Every hint in content/hints/b-002 is reviewed; EN and FR stay equivalent, follow docs/french-style.md and never identify or eliminate answer options
- [ ] #3 Explanation and hint lesson links match the current lesson anchors
- [ ] #4 pnpm check:hints, pnpm check:schemas, pnpm check:links and pnpm test pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read teaching, review and French guides and inspect all 99 B-002 explanations and 99 bilingual hints against current M2 lessons and official questions without changing official text. 2. Improve original explanation clarity while preserving quoted distractors and required parser delimiters; keep English-only fallback per owner decision. 3. Fix bilingual hint clarity, semantic answer-option leakage, French typography and lesson-link relevance without identifying or eliminating choices. 4. Run focused explanation and hint checks, required pnpm checks and macOS content-swift tests; record per-subsection review and evidence.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Owner decision: keep B-002 explanations English-only with existing fallback for now; do not translate explanation bodies or change their parser. Hints remain bilingual and must be equivalent. Scout found 99 explanations and 99 hints; semantic hint leakage is not fully covered by automated checks.
<!-- SECTION:NOTES:END -->
