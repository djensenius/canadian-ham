---
id: TASK-96.13
title: 'Lesson clarity and structure: M7 propagation'
status: Done
assignee:
  - '@worker'
created_date: '2026-12-08T02:40:43Z'
updated_date: '2026-12-08T18:41:33Z'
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
- [x] #1 Every lesson in content/lessons/m7-propagation is reviewed; unclear wording, weak flow, missing steps or gaps are fixed, and sections are restructured where that helps learners
- [x] #2 Lesson coverage of official questions is unchanged or improved, and every fact stays accurate for Canada
- [x] #3 Original quiz text (round titles, conceptChecks) for these lessons is reviewed and clear in EN and FR, following docs/french-style.md
- [x] #4 Any changed section anchors are updated everywhere they are referenced (quizzes, hints, explanations, apps)
- [x] #5 pnpm typecheck, pnpm test, pnpm check:schemas, pnpm import:check, pnpm check:links, pnpm check:hints and pnpm check:figures pass, and swift test in packages/content-swift passes on macOS
- [x] #6 Notes list the main changes per lesson
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Review M7 index and L-007-01..03 against teaching guide, rubric and the official B-007 bank; verify substantive claims (ground wave, NVIS/critical frequency, OWF/LUF limits, horizon model, 800 km tropo scale, meteor scatter range, Canadian band access) against the bank, exam-facts and authoritative references.
2. L-007-01: define critical frequency locally for NVIS, split overcompressed path paragraphs, move the band-name reference after skip geometry so paths -> layers -> figure -> skip flow is unbroken; keep all anchors, table, figure text and worked/faded practice.
3. L-007-02: clarify critical frequency vs MUF, state the 85 % OWF shortcut's limits (narrow window can drop below LUF), and Canadian qualification wording for band changes.
4. L-007-03: lead with everyday line-of-sight then enhancements; qualify the horizon model assumptions and the 800 km tropo scale; tidy meteor-scatter wording.
5. Review concept checks QZ-L-007-01..03 (EN only, fr null); reduce near-identical C1 choice wording only where it helps; keep pinned C3 transfer wording.
6. Run focused content tests, coverage/quiz/originality, typecheck, test, schemas, import, hints, links, figures and content-swift swift test; record figure-plan selections as blocked for coordinator.

Owner decision 2026-12-08 supersedes step 5: translate all missing French original concept-check prompts, choices, feedback and explanations in QZ-L-007-01..03-A from this branch’s final English, preserving correctness and official text. Verify completeness and run focused quiz/schema and affected tests; preserve fallback coverage.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Content commit c24ee385 (branch task-96.13-m7-lesson-clarity).
L-007-01: NVIS critical frequency defined where first used; ground-wave split into basic + daytime D-region paragraphs (~200 km conditional); HF NVIS backup needs HF-qualified operators and an open band; figure moved to lead the skip section; hop and geometry rules clarified (each rule holds the other factor fixed); worked example now finds at least three F2 hops; band-name section moved after skip content (tables unchanged) with a Canadian qualification note (Basic: above 30 MHz; below 30 MHz needs 80 % Basic, Morse or Advanced); 300 / f objective and NVIS summary bullet added.
L-007-02: phase/selective fading and polarization explained; solar section split (sunspots, radiation types, NRC 10.7 cm flux at DRAO Penticton, cycle); MUF/LUF/critical/OWF reordered as a window with two edges plus a model-limit paragraph (85 % shortcut can fall below LUF when the window is narrow); worked example checks both edges; SID defined.
L-007-03: sections reordered (horizon, tropo, sporadic E, aurora/meteor, clues); horizon model assumptions stated; 800 km qualified as the exam's normal-tropo figure and an outer limit for well-sited stations; inversion and tropo scatter explained; meteor scatter 30-100 MHz, 2 m possible but harder; summary reordered.
index.md: learner-facing scope sentence. QZ-L-007-01 C1-C3 and QZ-L-007-02 C3: plainer wording (ground wave, steeper angle, below the critical frequency); correctness, IDs, fr:null unchanged; QZ-L-007-03 untouched.
Sources: official B-007 bank answers; docs/exam-facts.md and B-001-015-003; Australian BoM Space Weather Services HF propagation pages; ITU-R P.373 concepts and 4/3-Earth horizon from established knowledge.
Checks: lesson coverage 100/100; check:quizzes 37 files/92 concept checks; check:explanations 984; originality first FAILED during editing (4 hits: shared numeric tokens and 8-word runs with B-007-003-002/-003/-004, B-007-004-004, B-007-007-010), reworded, then Originality issues: 0; focused node tests 87/87 pass; pnpm typecheck, test (283 passed), check:schemas (61 pass), import:check, check:hints, check:links, check:figures all exit 0; content-swift swift test 27 tests 0 failures.
Blocked: figure plan not run (no iPhone 17 Pro simulator, high host load). Triggered: CanadianHamLessonFiguresUITests M7 light/dark audits for L-007-01, L-007-02, L-007-03, testModule7LessonFigureDarkSample, testLessonFigureTextEquivalentsStartCollapsedAndExposeEachRowOnce. Coordinator to run via scripts/run-figure-plan-quiet.sh. Task stays In Progress.

Review fixes commit 8bc6ae2489717f4a0d67a23b28f5fe1f87ba1829: (1) NVIS: below critical frequency is now the dependable planning rule; steep oblique paths can return slightly above it (secant law, BoM SWS HF pages; B-007-006-001, B-007-006-004, B-007-001-002) in L-007-01 paths and summary, L-007-02 MUF section, QZ-L-007-02-A-C3 correct choice and feedback (correctness unchanged). (2) L-007-03 tropo: direct path ends at horizon (two 100 m towers ~82 km; 800 km direct would need ~9 400 m antennas); beyond-horizon diffraction/scatter lets best-equipped stations go farther; 800 km labelled exam approximation (B-007-007-010); beyond it any enhancement such as ducting (B-007-007-011), sporadic E, aurora, meteor scatter; summary updated. (3) Horizon overlap is necessary but not sufficient: power, gain, feed-line loss, receiver sensitivity and noise. Checks: coverage 100/100; quizzes 37/92; explanations 984/984; originality 0 issues; focused node tests 87/87; pnpm typecheck, test 283/283, check:schemas 61/61, import:check, check:hints, check:links, check:figures exit 0; content-swift 27 tests 0 failures. No headings changed. Figure-plan audits still pending; stays In Progress.

Reviewer note fix 5bc0bd5ce5b6e2f20cacb005097d84995355fdfa: L-007-03 accessible text formula now separates always-present weak troposcatter from weather-enhanced bending/ducting. Checks: coverage 100/100, originality 0 issues, focused node tests 87/87, check:hints, check:links, check:figures pass, content-swift 27 tests 0 failures. Figure-plan audits still pending; stays In Progress.

Owner explicitly chose to add the missing French original quiz translations; previous statements that translation was out of scope are superseded. French translations and their validation remain pending.

Owner-approved French translations completed and reviewed for all M7 original concept checks. On head 08e2b58868d134aadab73b9f1319f6154da68c45, pnpm typecheck/test (283 web tests), check:schemas, import:check, check:links, check:hints and check:figures passed; content-swift macOS 27 tests passed. Five quiet iOS figure and text-equivalent tests passed; per-test results in PR #1288. Real bundled French concept-check rendering was independently exercised by M5 French quiz accessibility tests. No full Apple suite is required for this content-only change.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Improved clarity and teaching flow across M7 propagation lessons and concept checks, including NVIS, propagation windows and horizon models; preserved official question text and anchors and translated original French quiz text. Required content and macOS renderer checks plus targeted iOS figure and text-equivalent tests passed; per-test details are recorded in PR #1288.
<!-- SECTION:FINAL_SUMMARY:END -->
