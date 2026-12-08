---
id: TASK-96.12
title: 'Explanation and hint clarity: B-006'
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:40Z'
updated_date: '2026-12-08T21:06:04Z'
labels:
  - content
dependencies:
  - TASK-96.11
parent_task_id: TASK-96
ordinal: 191000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review the original explanations (content/explanations/b-006) and hints (content/hints/b-006) for B-006 for clarity. This depends on the M6 feedlines and antennas lesson task because lesson anchors and wording may change. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every explanation in content/explanations/b-006 is reviewed and clarified where needed without changing quoted official answer text
- [ ] #2 Every hint in content/hints/b-006 is reviewed; EN and FR stay equivalent, follow docs/french-style.md and never identify or eliminate answer options
- [ ] #3 Explanation and hint lesson links match the current lesson anchors
- [ ] #4 pnpm check:hints, pnpm check:schemas, pnpm check:links and pnpm test pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read the five updated M6 lessons (L-006-01..05) and dump each B-006 question with official EN/FR stem and choices, explanation and hint.
2. Review subsections 001-013 in order: explanations for factual accuracy, clear conceptual teaching and accurate per-distractor notes (keep "Question ...", headers, sourceIndex lines and quoted official choice text exactly).
3. Review every hint against all four choices in EN and FR for direct or indirect identification/elimination across levels; convert leaky ladders to neutral single-level pointers with singleLevelReason; keep EN/FR equivalent and French typography per docs/french-style.md.
4. Verify every lessonLink/lesson citation points at a section that teaches the topic.
5. Run check:explanations --category B-006, check:hints, check:schemas, check:links, import:check, lesson originality, typecheck, test. No Apple/xbuild/swift runs (coordinator M4 figure audit active).
6. Commit content changes and record results in notes.

Owner decision 2026-12-08: B-001 and B-003-B-008 explanations remain English-only (body.fr null) with the existing app fallback for now; hints must stay equivalent in EN/FR.
<!-- SECTION:PLAN:END -->
