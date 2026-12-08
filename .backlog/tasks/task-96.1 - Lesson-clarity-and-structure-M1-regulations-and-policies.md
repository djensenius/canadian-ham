---
id: TASK-96.1
title: 'Lesson clarity and structure: M1 regulations and policies'
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:14Z'
updated_date: '2026-12-08T02:45:54Z'
labels:
  - content
dependencies: []
parent_task_id: TASK-96
ordinal: 180000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): a deeper clarity pass over content/lessons/m1-regulations-policies and the original text in its quizzes (QZ-L-001-*: round titles and conceptChecks). Restructuring may rename or move sections, which changes anchors referenced by quizzes, hints and explanations. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every lesson in content/lessons/m1-regulations-policies is reviewed; unclear wording, weak flow, missing steps or gaps are fixed, and sections are restructured where that helps learners
- [ ] #2 Lesson coverage of official questions is unchanged or improved, and every fact stays accurate for Canada
- [ ] #3 Original quiz text (round titles, conceptChecks) for these lessons is reviewed and clear in EN and FR, following docs/french-style.md
- [ ] #4 Any changed section anchors are updated everywhere they are referenced (quizzes, hints, explanations, apps)
- [ ] #5 pnpm typecheck, pnpm test, pnpm check:schemas, pnpm import:check, pnpm check:links, pnpm check:hints and pnpm check:figures pass, and swift test in packages/content-swift passes on macOS
- [ ] #6 Notes list the main changes per lesson
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Review all six M1 lessons and index against teaching guide, rubric and B-001 bank answers (including true statements inside NOT-correct items).
2. Fix unclear wording, jargon-before-definition (PEP/SSB/final RF stage), misleading headings and gaps; split overloaded tables where it reduces load; move misplaced paragraphs (for example mock-exam rehearsal into exam-day section).
3. Keep L-001-01 headings and round count stable (Apple UI tests pin Round 1 of 4 and its anchors).
4. Where a section is split or renamed, update the quiz round (sectionAnchor + EN/FR title) and hint lessonLink anchors only; no hint/explanation prose edits.
5. Review round titles EN/FR (NBSP before colon) for changed sections; conceptChecks stay empty per M1 policy.
6. Run typecheck, test, check:schemas, import:check, check:links, check:hints, check:figures, coverage/quizzes/originality and swift test in packages/content-swift.
<!-- SECTION:PLAN:END -->
