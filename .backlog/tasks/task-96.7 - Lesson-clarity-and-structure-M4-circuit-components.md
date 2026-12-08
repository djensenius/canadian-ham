---
id: TASK-96.7
title: 'Lesson clarity and structure: M4 circuit components'
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-08T02:40:28Z'
updated_date: '2026-12-08T03:57:30Z'
labels:
  - content
dependencies: []
parent_task_id: TASK-96
ordinal: 186000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): a deeper clarity pass over content/lessons/m4-circuit-components and the original text in its quizzes (QZ-L-004-*: round titles and conceptChecks). Restructuring may rename or move sections, which changes anchors referenced by quizzes, hints and explanations. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every lesson in content/lessons/m4-circuit-components is reviewed; unclear wording, weak flow, missing steps or gaps are fixed, and sections are restructured where that helps learners
- [ ] #2 Lesson coverage of official questions is unchanged or improved, and every fact stays accurate for Canada
- [ ] #3 Original quiz text (round titles, conceptChecks) for these lessons is reviewed and clear in EN and FR, following docs/french-style.md
- [ ] #4 Any changed section anchors are updated everywhere they are referenced (quizzes, hints, explanations, apps)
- [ ] #5 pnpm typecheck, pnpm test, pnpm check:schemas, pnpm import:check, pnpm check:links, pnpm check:hints and pnpm check:figures pass, and swift test in packages/content-swift passes on macOS
- [ ] #6 Notes list the main changes per lesson
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read guides, lessons, quizzes, hints and the B-004 bank; validate scout leads against sources (Barkhausen criterion, JFET cut-off, flyback-diode orientation, bleeder/stored-charge guidance, ohmmeter isolation).
2. L-004-01: clarify gain/dB, speech band, sustained-oscillation conditions, diode symbol, rectifier output, E12 choice; reword hum Try-it so it reasons from the stated setup instead of treating hum as proof.
3. L-004-02: add an at-a-glance overview with the control-terminals figure before NPN arrow text; explain N/P layers and polarity; flyback diode orientation; JFET cut-off limit; tube discharge caution that does not rely on a bleeder.
4. L-004-03: move Tolerance ranges before the worked examples; add power-off/discharge/parallel-path ohmmeter advice; keep table, anchors and Try-its.
5. index.md: learner-facing module summary.
6. Concept checks: QZ-L-004-02-A-C2 states the JFET stays in its conducting range; review others with minimal change.
7. Keep every hint anchor, figure ID/alt/text equivalent and official mapping. Run focused content tests, typecheck, test, schemas, import, hints, links, figures and content-swift swift test; record results. Leave In Progress pending figure audits.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Baseline before edits (worktree at 027edfd5): check-lesson-originality --all 0 issues; coverage 100/100; quizzes 37 files/92 concept checks OK; check-hints 984 OK.
<!-- SECTION:NOTES:END -->
