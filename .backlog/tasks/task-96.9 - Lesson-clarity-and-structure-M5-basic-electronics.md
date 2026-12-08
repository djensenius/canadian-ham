---
id: TASK-96.9
title: 'Lesson clarity and structure: M5 basic electronics'
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:33Z'
updated_date: '2026-12-08T04:09:25Z'
labels:
  - content
dependencies: []
parent_task_id: TASK-96
ordinal: 188000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): a deeper clarity pass over content/lessons/m5-basic-electronics and the original text in its quizzes (QZ-L-005-*: round titles and conceptChecks). Restructuring may rename or move sections, which changes anchors referenced by quizzes, hints and explanations. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every lesson in content/lessons/m5-basic-electronics is reviewed; unclear wording, weak flow, missing steps or gaps are fixed, and sections are restructured where that helps learners
- [ ] #2 Lesson coverage of official questions is unchanged or improved, and every fact stays accurate for Canada
- [ ] #3 Original quiz text (round titles, conceptChecks) for these lessons is reviewed and clear in EN and FR, following docs/french-style.md
- [ ] #4 Any changed section anchors are updated everywhere they are referenced (quizzes, hints, explanations, apps)
- [ ] #5 pnpm typecheck, pnpm test, pnpm check:schemas, pnpm import:check, pnpm check:links, pnpm check:hints and pnpm check:figures pass, and swift test in packages/content-swift passes on macOS
- [ ] #6 Notes list the main changes per lesson
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read guides (teaching guide, rubric, french-style, lessons/hints READMEs) and the six M5 lessons, index and QZ-L-005-0x concept checks.
2. Fix confusing sentences, overcompressed rules, unexplained jargon, ordering and missing steps; keep heading anchors, IDs, official text, worked-example structure, faded practice, Try-its and figures (no figure text changes unless needed).
3. Add safety/model caveats where scout leads are confirmed (battery current sharing, S-meter stable path, inductor coupling, mains measurement), verified against authoritative sources.
4. Review concept-check text in QZ-L-005-01..06-A (English, fr:null preserved).
5. Run focused content tests, coverage/quiz/originality, pnpm typecheck/test/check:schemas/import:check/check:hints/check:links/check:figures, swift test in packages/content-swift.
6. Commit, record notes; keep In Progress while figure plan blocked.
<!-- SECTION:PLAN:END -->
