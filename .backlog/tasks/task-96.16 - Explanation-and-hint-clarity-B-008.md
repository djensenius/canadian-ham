---
id: TASK-96.16
title: 'Explanation and hint clarity: B-008'
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:51Z'
updated_date: '2026-12-08T21:34:06Z'
labels:
  - content
dependencies:
  - TASK-96.15
parent_task_id: TASK-96
ordinal: 195000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review the original explanations (content/explanations/b-008) and hints (content/hints/b-008) for B-008 for clarity. This depends on the M8 interference and suppression lesson task because lesson anchors and wording may change. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every explanation in content/explanations/b-008 is reviewed and clarified where needed without changing quoted official answer text
- [ ] #2 Every hint in content/hints/b-008 is reviewed; EN and FR stay equivalent, follow docs/french-style.md and never identify or eliminate answer options
- [ ] #3 Explanation and hint lesson links match the current lesson anchors
- [ ] #4 pnpm check:hints, pnpm check:schemas, pnpm check:links and pnpm test pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Dump all 55 B-008 questions (EN/FR stems and choices), explanations and hints; read L-008-01 and L-008-02 in full.
2. Review each subsection (001, 002, 005 against L-008-01; 003, 004 against L-008-02): clarify correct-answer teaching and make every distractor note technically accurate, keeping quoted official choice text, sourceIndex format and citations unchanged.
3. Review every hint against all four choices in EN and FR (single and combined levels); rewrite leaking hints or reduce them to neutral single-level pointers with singleLevelReason; verify lesson anchors teach the topic and French typography.
4. Focus items: B-008-001-010, B-008-005-009, B-008-004-010, out-of-band vs spurious wording (keep B-008-004-004 pinned phrases).
5. Run check:explanations, check:hints, check:schemas, check:links, import:check, originality, typecheck and pnpm test; no Apple/xbuild/swift runs.
6. Commit with required trailers and record results in notes.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Owner decision (relayed by coordinator 2026-12-08): B-001 and B-003 to B-008 explanations remain English-only with the existing fallback (body.fr null) for now; hints must stay equivalent in EN and FR.
<!-- SECTION:NOTES:END -->
