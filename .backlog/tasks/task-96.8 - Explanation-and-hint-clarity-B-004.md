---
id: TASK-96.8
title: 'Explanation and hint clarity: B-004'
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:31Z'
updated_date: '2026-12-08T21:49:49Z'
labels:
  - content
dependencies:
  - TASK-96.7
parent_task_id: TASK-96
ordinal: 187000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review the original explanations (content/explanations/b-004) and hints (content/hints/b-004) for B-004 for clarity. This depends on the M4 circuit components lesson task because lesson anchors and wording may change. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every explanation in content/explanations/b-004 is reviewed and clarified where needed without changing quoted official answer text
- [ ] #2 Every hint in content/hints/b-004 is reviewed; EN and FR stay equivalent, follow docs/french-style.md and never identify or eliminate answer options
- [ ] #3 Explanation and hint lesson links match the current lesson anchors
- [ ] #4 pnpm check:hints, pnpm check:schemas, pnpm check:links and pnpm test pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read teaching, review, hint and French guides; inspect all 63 B-004 explanations and 63 bilingual hints against official EN/FR questions/choices and current M4 lessons (001-002 L-004-01, 003-005 L-004-02, 006 L-004-03). 2. Clarify explanations and distractor notes where needed, preserving quoted official text, sourceIndex format, citations and parser delimiters; keep English-only fallback. 3. Fix hint leakage, EN/FR equivalence, French typography and lesson-link relevance; verify scout flags (006-005/010, 003-004, 005-003). 4. Run focused B-004 explanation/hint checks and required pnpm checks (no Apple/xbuild/swift test while coordinator suite runs); record per-subsection review in notes.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Owner decision: B-001 and B-003 to B-008 explanations remain English-only with the existing fallback for now; do not translate explanation bodies. Hints must stay equivalent in EN and FR. Scout: 63 explanations, 63 hints (59 single-level, 4 two-level); semantic leakage is not fully covered by automated checks.
<!-- SECTION:NOTES:END -->
