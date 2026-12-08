---
id: TASK-96.15
title: 'Lesson clarity and structure: M8 interference and suppression'
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:48Z'
updated_date: '2026-12-08T05:07:33Z'
labels:
  - content
dependencies: []
parent_task_id: TASK-96
ordinal: 194000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): a deeper clarity pass over content/lessons/m8-interference-suppression and the original text in its quizzes (QZ-L-008-*: round titles and conceptChecks). Restructuring may rename or move sections, which changes anchors referenced by quizzes, hints and explanations. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every lesson in content/lessons/m8-interference-suppression is reviewed; unclear wording, weak flow, missing steps or gaps are fixed, and sections are restructured where that helps learners
- [ ] #2 Lesson coverage of official questions is unchanged or improved, and every fact stays accurate for Canada
- [ ] #3 Original quiz text (round titles, conceptChecks) for these lessons is reviewed and clear in EN and FR, following docs/french-style.md
- [ ] #4 Any changed section anchors are updated everywhere they are referenced (quizzes, hints, explanations, apps)
- [ ] #5 pnpm typecheck, pnpm test, pnpm check:schemas, pnpm import:check, pnpm check:links, pnpm check:hints and pnpm check:figures pass, and swift test in packages/content-swift passes on macOS
- [ ] #6 Notes list the main changes per lesson
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Review L-008-01, L-008-02, index and QZ-L-008-01/02-A against teaching guide, rubric, hints README and bank B-008.
2. L-008-01: add roadmap; move common/differential-mode definitions to first need (ferrite section); turn troubleshooting observations into clue-not-proof interpretations; correct dummy-load wording; define filters at first use and reduce repeated filter/placement text; add ferrite material, mains-rated filter, receive-only filter and safety notes.
3. L-008-02: umbrella unwanted-emission definitions; fix objective wording; realistic in-band harmonic frequencies; define flat topping; low-pass placement and limits; clearer mic-gain story; key-click and troubleshooting sequence with safety (covers, HV, dummy load limits).
4. Quizzes: review C1-C3; update 02-C1 frequencies and 02-C2 feedback (emissions pass is not electrical-safety proof). Keep IDs, official lists, regex-pinned answers.
5. Preserve every ##/### slug, hint anchors, figures, Try-it/faded counts. Run content checks and macOS swift test; record per-lesson changes and sources.
<!-- SECTION:PLAN:END -->
