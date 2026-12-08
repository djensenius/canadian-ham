---
id: TASK-96.11
title: 'Lesson clarity and structure: M6 feedlines and antennas'
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:38Z'
updated_date: '2026-12-08T04:26:03Z'
labels:
  - content
dependencies: []
parent_task_id: TASK-96
ordinal: 190000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): a deeper clarity pass over content/lessons/m6-feedlines-antennas and the original text in its quizzes (QZ-L-006-*: round titles and conceptChecks). Restructuring may rename or move sections, which changes anchors referenced by quizzes, hints and explanations. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every lesson in content/lessons/m6-feedlines-antennas is reviewed; unclear wording, weak flow, missing steps or gaps are fixed, and sections are restructured where that helps learners
- [ ] #2 Lesson coverage of official questions is unchanged or improved, and every fact stays accurate for Canada
- [ ] #3 Original quiz text (round titles, conceptChecks) for these lessons is reviewed and clear in EN and FR, following docs/french-style.md
- [ ] #4 Any changed section anchors are updated everywhere they are referenced (quizzes, hints, explanations, apps)
- [ ] #5 pnpm typecheck, pnpm test, pnpm check:schemas, pnpm import:check, pnpm check:links, pnpm check:hints and pnpm check:figures pass, and swift test in packages/content-swift passes on macOS
- [ ] #6 Notes list the main changes per lesson
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read guides, M6 lessons and QZ-L-006-01..05-A concept checks; map official question coverage and heading anchors used by hints/quizzes.
2. Deeper readability pass per lesson (index + l-006-01..05): fix confusing sentences, overcompressed rules, jargon, ordering, missing steps; keep anchors, IDs, figures, worked-example/faded-practice/Try-it structure; fix L-006-03 figure/formula ordering and Try-it leakage, L-006-05 tree example transfer, add stop-transmitting cautions to L-006-02/05 scenarios; verify technical qualifications against sources.
3. Review EN concept-check text (fr:null preserved), keep official text/IDs/mappings verbatim.
4. Run focused content tests, coverage/quiz/originality, pnpm typecheck/test/check:schemas/import:check/check:hints/check:links/check:figures, swift test in packages/content-swift; record failures.
5. Commit; keep In Progress pending figure-plan run.
<!-- SECTION:PLAN:END -->
