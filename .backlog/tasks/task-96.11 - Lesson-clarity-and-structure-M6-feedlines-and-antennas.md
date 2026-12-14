---
id: TASK-96.11
title: 'Lesson clarity and structure: M6 feedlines and antennas'
status: Done
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:38Z'
updated_date: '2026-12-08T18:40:26Z'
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
- [x] #1 Every lesson in content/lessons/m6-feedlines-antennas is reviewed; unclear wording, weak flow, missing steps or gaps are fixed, and sections are restructured where that helps learners
- [x] #2 Lesson coverage of official questions is unchanged or improved, and every fact stays accurate for Canada
- [x] #3 Original quiz text (round titles, conceptChecks) for these lessons is reviewed and clear in EN and FR, following docs/french-style.md
- [x] #4 Any changed section anchors are updated everywhere they are referenced (quizzes, hints, explanations, apps)
- [x] #5 pnpm typecheck, pnpm test, pnpm check:schemas, pnpm import:check, pnpm check:links, pnpm check:hints and pnpm check:figures pass, and swift test in packages/content-swift passes on macOS
- [x] #6 Notes list the main changes per lesson
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read guides, M6 lessons and QZ-L-006-01..05-A concept checks; map official question coverage and heading anchors used by hints/quizzes.
2. Deeper readability pass per lesson (index + l-006-01..05): fix confusing sentences, overcompressed rules, jargon, ordering, missing steps; keep anchors, IDs, figures, worked-example/faded-practice/Try-it structure; fix L-006-03 figure/formula ordering and Try-it leakage, L-006-05 tree example transfer, add stop-transmitting cautions to L-006-02/05 scenarios; verify technical qualifications against sources.
3. Review EN concept-check text (fr:null preserved), keep official text/IDs/mappings verbatim.
4. Run focused content tests, coverage/quiz/originality, pnpm typecheck/test/check:schemas/import:check/check:hints/check:links/check:figures, swift test in packages/content-swift; record failures.
5. Commit; keep In Progress pending figure-plan run.

Owner decision 2026-12-08 supersedes step 3: translate all missing French original concept-check prompts, choices, feedback and explanations in QZ-L-006-01..05-A from this branch’s final English, preserving correctness and official text. Verify completeness and run focused quiz/schema and affected tests; preserve fallback coverage.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Readability pass (worker): L-006-01 Z0 defined in plain words, coax/open-wire geometry and mismatch steps split, dielectric/shield paragraph split, balanced-line bullets; L-006-02 loss causes, SWR reading bullets, stop-transmitting-before-handling cautions (warm cable check, faults, Try-it 3), tuner vs feed-point transformer placement and meter-position wording consistent with M3 PR #1284, impedance example restated on 75 ohm line; L-006-03 wavelength defined before formula with unit-cancelling step, polarization split into VHF/UHF, ground wave, HF skywave, end effect and why-length-sets-frequency explained, wavelength-dipole-example figure moved after the 143/f formula, Try-it 4 moved to 24.9 MHz (no figure answer leak), trap behaviour bullets; L-006-04 dBi/dBd bullets, main lobe defined before beamwidth, stacking 3 dB labelled ideal exam model with real-stack caveat, vertical omnidirectional labelled simple model with installation caveat; L-006-05 tree-support example made generic (no compass answer for quiz C1), random-wire counterpoise defined and stop-transmitting caution added (text and Try-it 2), harmonic defined for trap tradeoff, loop feed/polarization reasoning; index intro plain-language. Concept checks: QZ-L-006-01-A-C1 prompt jargon replaced, C1/C4 feedback clarified, C3 correct feedback adds stop-transmitting/cool-down; QZ-L-006-03-A-C2 correct choice reworded. Official EN/FR, IDs, mappings, anchors unchanged; fr null preserved.
Checks: lesson coverage 100/100; check-quizzes 37 files/521 refs/92 concept checks; originality --all first reported 6 numeric-token findings from added number words (one/half/two/3 dB) in L-006-02/03/04/05; reworded, rerun 0 issues; focused node tests 87/87; pnpm typecheck pass; pnpm test pass (250, 23, 127, 283); check:schemas 61/61; import:check, check:hints (984), check:links, check:figures (39) pass; content-swift swift test 27 XCTest 0 failures; git diff --check clean.
Safety sources: bank B-003-020-008, B-003-020-009, B-003-019-007 (RF burns); existing L-003-08 and L-008-02 stop-transmitting guidance.
Blocked: M6 lesson figure audits (CanadianHamLessonFiguresUITests testModule6LessonFiguresLightPart1/Part1NextLesson/Part2/Part2NextLesson/Part3, testModule6LessonFigureDarkSample; plus L-006-03 CanadianHamPracticeUITests reader audits possibly affected) not run: iPhone 17 Pro simulator missing and host load; coordinator to schedule via scripts/run-figure-plan-quiet.sh.

Review fixes (commit after 526f918e): L-006-05 harmonic text now says no antenna is a harmonic filter, a dipole can radiate its third harmonic (~1.5 wavelengths), harmonic control belongs to transmitter filtering; L-006-03 traps described as idealized model, real traps finite impedance and often tuned off-band so outer wire can carry current; L-006-02 catalogue loss defined as matched-line loss, matched assumption added to worked example, both faded practices, check-your-work, Try-it 1, summary, and QZ-L-006-02-A-C1 prompt; LC tuner reactance both cancels load reactance and transforms resistance (L/pi network), so purely resistive high loads can be matched. Headings unchanged. Originality first flagged 3 number-word blocks (1:1, two jobs, one and a half); reworded, rerun 0 issues. Checks: coverage 100/100; quizzes 37/521/92; focused node tests 87/87; pnpm typecheck pass; pnpm test 250/23/127/283 pass; check:schemas 61/61; import:check, check:hints 984, check:links, check:figures 39 pass; content-swift 27 tests 0 failures; git diff --check clean. Still blocked: M6 figure audits pending (task remains In Progress).

Owner explicitly chose to add the missing French original quiz translations; previous statements that translation was out of scope are superseded. French translations and their validation remain pending.

Owner-approved French translations completed and reviewed for all M6 original concept checks. On head 444efa83bdb1096d8d5e399c3a7698da214c2790, pnpm typecheck/test (283 web tests), check:schemas, import:check, check:links, check:hints and check:figures passed; content-swift macOS 27 tests passed. Six quiet iOS figure audits and four L-006-03 reader/navigation audits passed; per-test results in PR #1287. Real bundled French concept-check rendering was independently exercised by M5 French quiz accessibility tests. No full Apple suite is required for this content-only change.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Improved clarity and teaching flow across all M6 lessons and concept checks, including feedline safety, matched loss and antenna models; preserved official question text and anchors and translated original French quiz text. Required content and macOS renderer checks plus targeted iOS figure and reader audits passed; per-test details are recorded in PR #1287.
<!-- SECTION:FINAL_SUMMARY:END -->
