---
id: TASK-96.5
title: 'Lesson clarity and structure: M3 station practice and safety'
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:24Z'
updated_date: '2026-12-08T03:38:12Z'
labels:
  - content
dependencies: []
parent_task_id: TASK-96
ordinal: 184000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): a deeper clarity pass over content/lessons/m3-station-practice-safety and the original text in its quizzes (QZ-L-003-*: round titles and conceptChecks). Restructuring may rename or move sections, which changes anchors referenced by quizzes, hints and explanations. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every lesson in content/lessons/m3-station-practice-safety is reviewed; unclear wording, weak flow, missing steps or gaps are fixed, and sections are restructured where that helps learners
- [ ] #2 Lesson coverage of official questions is unchanged or improved, and every fact stays accurate for Canada
- [ ] #3 Original quiz text (round titles, conceptChecks) for these lessons is reviewed and clear in EN and FR, following docs/french-style.md
- [ ] #4 Any changed section anchors are updated everywhere they are referenced (quizzes, hints, explanations, apps)
- [ ] #5 pnpm typecheck, pnpm test, pnpm check:schemas, pnpm import:check, pnpm check:links, pnpm check:hints and pnpm check:figures pass, and swift test in packages/content-swift passes on macOS
- [ ] #6 Notes list the main changes per lesson
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read the M3 index, eight L-003 lessons and QZ-L-003-01-A..08-A concept checks against the teaching guide and review rubric.
2. Fix confusing sentences, compressed rules, unexplained jargon, ordering and missing steps lesson by lesson; keep all heading anchors, IDs, coverage, figures, Try-its and faded practice.
3. Verify substantive safety/regulatory wording (dummy load, shock/storm, RF exposure, bandwidth, final-stage DC input) against the ISED bank, docs/exam-facts.md and official sources.
4. Revise concept-check EN text only where clarity improves (fr stays null).
5. Run coverage, quiz, originality, focused content tests, typecheck/test/schemas/import/hints/links/figures and macOS swift test; record results.
6. Commit; leave In Progress pending the figure-plan audit.
<!-- SECTION:PLAN:END -->
