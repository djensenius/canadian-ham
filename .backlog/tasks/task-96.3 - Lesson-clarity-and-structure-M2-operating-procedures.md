---
id: TASK-96.3
title: 'Lesson clarity and structure: M2 operating procedures'
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-08T02:40:19Z'
updated_date: '2026-12-08T03:26:20Z'
labels:
  - content
dependencies: []
parent_task_id: TASK-96
ordinal: 182000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): a deeper clarity pass over content/lessons/m2-operating-procedures and the original text in its quizzes (QZ-L-002-*: round titles and conceptChecks). Restructuring may rename or move sections, which changes anchors referenced by quizzes, hints and explanations. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every lesson in content/lessons/m2-operating-procedures is reviewed; unclear wording, weak flow, missing steps or gaps are fixed, and sections are restructured where that helps learners
- [ ] #2 Lesson coverage of official questions is unchanged or improved, and every fact stays accurate for Canada
- [ ] #3 Original quiz text (round titles, conceptChecks) for these lessons is reviewed and clear in EN and FR, following docs/french-style.md
- [ ] #4 Any changed section anchors are updated everywhere they are referenced (quizzes, hints, explanations, apps)
- [ ] #5 pnpm typecheck, pnpm test, pnpm check:schemas, pnpm import:check, pnpm check:links, pnpm check:hints and pnpm check:figures pass, and swift test in packages/content-swift passes on macOS
- [ ] #6 Notes list the main changes per lesson
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Review index.md and L-002-01..04 against teaching-guide, rubric and bank coverage; list confusing sentences, compressed rules, undefined jargon, ordering and missing steps.
2. Rewrite only where it helps learners; keep every existing heading (and anchor) so hints, quizzes and explanations stay valid; keep Try-it counts/answers and faded-practice structure; leave figure directives and illustration briefs unchanged.
3. Verify safety/regulatory claims (distress/urgency/safety ladder, great-circle long path, offsets, UTC) against the active bank and authoritative sources (ITU RR, ISED RIC-3); do not invent rules.
4. Review QZ-L-002-01..04-A concept checks (EN; FR is null throughout M2 and adding translations is out of scope) and fix unclear prompts/feedback, keeping official IDs and correct answers.
5. Run focused content checks (coverage, quizzes, originality, explanations, links, hints, figures, schemas, import, watch alphabet, faded-practice and try-it tests), swift test in packages/content-swift, pnpm typecheck and pnpm test.
6. Record per-lesson notes and the figure-plan selections triggered (lesson Markdown with figure directives changed); leave In Progress until the coordinator runs the figure plan.
<!-- SECTION:PLAN:END -->
