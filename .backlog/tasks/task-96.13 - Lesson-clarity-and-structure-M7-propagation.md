---
id: TASK-96.13
title: 'Lesson clarity and structure: M7 propagation'
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-08T02:40:43Z'
updated_date: '2026-12-08T04:45:28Z'
labels:
  - content
dependencies: []
parent_task_id: TASK-96
ordinal: 192000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): a deeper clarity pass over content/lessons/m7-propagation and the original text in its quizzes (QZ-L-007-*: round titles and conceptChecks). Restructuring may rename or move sections, which changes anchors referenced by quizzes, hints and explanations. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every lesson in content/lessons/m7-propagation is reviewed; unclear wording, weak flow, missing steps or gaps are fixed, and sections are restructured where that helps learners
- [ ] #2 Lesson coverage of official questions is unchanged or improved, and every fact stays accurate for Canada
- [ ] #3 Original quiz text (round titles, conceptChecks) for these lessons is reviewed and clear in EN and FR, following docs/french-style.md
- [ ] #4 Any changed section anchors are updated everywhere they are referenced (quizzes, hints, explanations, apps)
- [ ] #5 pnpm typecheck, pnpm test, pnpm check:schemas, pnpm import:check, pnpm check:links, pnpm check:hints and pnpm check:figures pass, and swift test in packages/content-swift passes on macOS
- [ ] #6 Notes list the main changes per lesson
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Review M7 index and L-007-01..03 against teaching guide, rubric and the official B-007 bank; verify substantive claims (ground wave, NVIS/critical frequency, OWF/LUF limits, horizon model, 800 km tropo scale, meteor scatter range, Canadian band access) against the bank, exam-facts and authoritative references.
2. L-007-01: define critical frequency locally for NVIS, split overcompressed path paragraphs, move the band-name reference after skip geometry so paths -> layers -> figure -> skip flow is unbroken; keep all anchors, table, figure text and worked/faded practice.
3. L-007-02: clarify critical frequency vs MUF, state the 85 % OWF shortcut's limits (narrow window can drop below LUF), and Canadian qualification wording for band changes.
4. L-007-03: lead with everyday line-of-sight then enhancements; qualify the horizon model assumptions and the 800 km tropo scale; tidy meteor-scatter wording.
5. Review concept checks QZ-L-007-01..03 (EN only, fr null); reduce near-identical C1 choice wording only where it helps; keep pinned C3 transfer wording.
6. Run focused content tests, coverage/quiz/originality, typecheck, test, schemas, import, hints, links, figures and content-swift swift test; record figure-plan selections as blocked for coordinator.
<!-- SECTION:PLAN:END -->
