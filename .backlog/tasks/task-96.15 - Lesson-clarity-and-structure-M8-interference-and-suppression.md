---
id: TASK-96.15
title: 'Lesson clarity and structure: M8 interference and suppression'
status: Done
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:48Z'
updated_date: '2026-12-08T18:43:17Z'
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
- [x] #1 Every lesson in content/lessons/m8-interference-suppression is reviewed; unclear wording, weak flow, missing steps or gaps are fixed, and sections are restructured where that helps learners
- [x] #2 Lesson coverage of official questions is unchanged or improved, and every fact stays accurate for Canada
- [x] #3 Original quiz text (round titles, conceptChecks) for these lessons is reviewed and clear in EN and FR, following docs/french-style.md
- [x] #4 Any changed section anchors are updated everywhere they are referenced (quizzes, hints, explanations, apps)
- [x] #5 pnpm typecheck, pnpm test, pnpm check:schemas, pnpm import:check, pnpm check:links, pnpm check:hints and pnpm check:figures pass, and swift test in packages/content-swift passes on macOS
- [x] #6 Notes list the main changes per lesson
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Review L-008-01, L-008-02, index and QZ-L-008-01/02-A against teaching guide, rubric, hints README and bank B-008.
2. L-008-01: add roadmap; move common/differential-mode definitions to first need (ferrite section); turn troubleshooting observations into clue-not-proof interpretations; correct dummy-load wording; define filters at first use and reduce repeated filter/placement text; add ferrite material, mains-rated filter, receive-only filter and safety notes.
3. L-008-02: umbrella unwanted-emission definitions; fix objective wording; realistic in-band harmonic frequencies; define flat topping; low-pass placement and limits; clearer mic-gain story; key-click and troubleshooting sequence with safety (covers, HV, dummy load limits).
4. Quizzes: review C1-C3; update 02-C1 frequencies and 02-C2 feedback (emissions pass is not electrical-safety proof). Keep IDs, official lists, regex-pinned answers.
5. Preserve every ##/### slug, hint anchors, figures, Try-it/faded counts. Run content checks and macOS swift test; record per-lesson changes and sources.

Owner decision 2026-12-08: translate all missing French original concept-check prompts, choices, feedback and explanations in QZ-L-008-01/02-A from this branch’s final English, preserving correctness and official text. Verify completeness and run focused quiz/schema and affected tests; preserve fallback coverage.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Per-lesson changes (code commit d4dded1782c768edd423ad4e9cd9040d94722991):
L-008-01: added a roadmap; moved common/differential-mode definitions from the intro to first use in the ferrite section (with why ferrite leaves differential current alone); replaced the troubleshooting observation list with an Observation / What it suggests / What it does not prove table (symptoms vs proof); defined dummy load and corrected wording: it greatly reduces radiation but does not guarantee zero; inverter shutdown only with owner permission via manufacturer steps, never opened; overload section restructured into named effects (desensitization, broad trouble, intermodulation), defined off-channel and non-linear, moved band-independence clue into prose with harmonic contrast; explained third-order products; worked-example closing sentence clarified; receiver-filter section defines filter, high-pass and band-pass at first use, keeps input filter first and attenuator fallback, IF-filter limit split out; audio rectification defines rectify, adds clue-not-proof line, keeps telephone RFI filter at phone end; powered-speaker story forward-references the station common-mode choke; ferrite section adds placement/turns/material list and mains-safety (no DIY parts on mains; certified mains-rated filters); common-mode section defines a coax common-mode choke; memory trick notes reject/notch names; low-pass section lists its three jobs incl. transmitter-output harmonics pointer; 4.2 MHz beacon example changed to 3.6 MHz amateur net; high-pass section now points back instead of repeating; placement section adds power/mains ratings and receive-only filter warning and reconciles AC line filter placement; triage table gains intro (hypothesis not verdict) plus switching-noise and harmonic rows; etiquette step 6 logic fixed; Try-it 4 defines birdie; Try-it 2 answer reworded; two common mistakes and two summary lines added.
L-008-02: roadmap; objective wording fixed (out-of-band is not a kind of spurious); spurious section now defines necessary bandwidth and unwanted emissions with an out-of-band vs spurious table, places transmitter intermodulation as spurious, and adds cover safety (emissions pass is not electrical-safety proof); figure intro sentence; harmonics defines integer, adds retune-tracking test and real band-limit guidance, moves switching-supply side note last; non-amateur example frequencies replaced with Canadian amateur ones (worked 3.6 -> 10.8 MHz; faded 3.55 -> 14.2 MHz, retune 3.75 -> 15.0 MHz, notes 14.2 MHz is in 20 m; Try-it 1 3.52 -> 17.6 MHz fifth); overdrive section defines linear, drive and flat topping, removes repeated OOB/spurious definition, explains why overdriven RF makes harmonics, low-pass placement after the last RF power stage, rating, and that it cannot remove splatter; mic-gain story rewritten; key clicks define rise/decay time, separate local key-contact clicks vs distant waveform clicks, define keying filter; parasitic defines positive feedback, clue vs measurement, high-voltage repair caution; troubleshooting sequence adds low-power/dummy-load (not zero radiation), retune and drive-reduction interpretation, power-off before touching, evidence-not-proof; common mistakes and summary extended.
index.md reviewed, unchanged. QZ-L-008-01-A reviewed, unchanged (C1-C3 clear). QZ-L-008-02-A: C1 frequencies moved to 3.65/10.95/3.8 MHz (11.4, 7.6 MHz arithmetic); C2 correct feedback and explanation now say an emissions pass is not electrical-safety proof and refitting the cover is normal. No quizzes have round titles. FR fields left null: AC3 FR portion not authorized (no translations), so AC3 stays unchecked.
Anchors: every #/##/### heading line identical before/after (diff of heading list empty); 55 hint anchors unchanged; Try-it 5/5, faded 1/2, one figure each unchanged.
Sources checked: content/generated/basic-2025-07-15/questions.json B-008 and B-003-001-001/002, B-005-010-007 (paraphrased, originality 0 issues); L-007-01 band table (RBR-4 values: 80 m 3.5-4.0 MHz, 17 m 18.068-18.168 MHz; 20 m 14.000-14.350 MHz per RBR-4); ITU Radio Regulations Article 1 Nos. 1.144-1.146 for out-of-band, spurious and unwanted emissions (from reference knowledge, consistent with EXP-B-008-004-004 test). All arithmetic recomputed.
Checks: pnpm typecheck exit 0; pnpm check:schemas 61/61; pnpm import:check exit 0; pnpm check:links pass; pnpm check:hints 984 files pass; pnpm check:figures pass (39 SVG, 39 refs); pnpm test exit 0 (content-tools 250/250, 127/127, vitest 23/23 and 283/283); lesson coverage 100/100; check:quizzes (module 2 files and full 37) pass; lesson-originality:all 0 issues, 0 stale; check:explanations pass; DEVELOPER_DIR=... swift test --package-path packages/content-swift 27 XCTest 0 failures. No initial failures.
Pending (not run by worker): figure plan CanadianHamLessonFiguresUITests testModule8LessonFiguresLightPart1, testModule8LessonFiguresLightPart2, testModule8LessonFigureDarkSample via scripts/run-figure-plan-quiet.sh under coordinator control.

Review round 1 fixes (commit 6cc1535948f64a75751008290a9659794120558f): (P1) QZ-L-008-02-A C2 now keys refit cover + solve cooling safely + recheck covered setup; uncovered operation is a distractor whose feedback says an emissions pass is not electrical-safety proof. Pinned answer regex updated in lesson-faded-practice.test.ts and a new test asserts uncovered operation is never correct (verified to fail on the old content: 2 failures). (P2) L-008-02 intermod products classified by where they land, per ITU RR 1.144-1.146 (in necessary bandwidth / out-of-band splatter / spurious). (P2) Low-pass wording now requires cut-off above operating band, stopband covering harmonics, impedance and power ratings, with 3.6->7.2 MHz in-passband example; summary and L-008-01 low-pass bullet aligned. (P2) L-008-01 overload band-dependence softened in table, prose, triage and L-008-02 harmonics paragraph; dummy load 'usually in a shielded case'. Checks: headings unchanged; coverage 100/100; quizzes 37 files/521 refs/92 checks; module 20/6; originality 0; explanations 984/984; typecheck, check:schemas, import:check, check:links, check:hints, check:figures, pnpm test all exit 0; faded-practice 62/62; swift test content-swift 27 tests 0 failures. Figure-plan audits for Module 8 still pending; AC3 FR not authorized.

Review round 2 fixes (commit 49a70e7850d0b14123007ff180fbf54f7f7e0e6f): L-008-02 intermod now classified by producing process as well as position (ITU RR 1.144/1.145, RSS-Gen definitions; official B-008-003-002 shows spurious emissions near your frequency); spurious products may be near the signal, no fixed gap. Low-pass: transition band added; 14.1 MHz example (28.2 MHz 2nd harmonic in passband, 42.3 MHz 3rd only if in published stopband); external amplifier 3.6->7.2 MHz harmonic needs amplifier output filtering or a suitably rated filter after it. L-008-01 low-pass bullet says stopband. Checks: headings unchanged; coverage 100/100; module quiz 20/6; originality 0; faded-practice 62/62; typecheck, check:schemas, import:check, check:links, check:hints, check:figures, pnpm test exit 0; content-swift swift test 27 tests 0 failures. Module 8 figure-plan audits still pending; AC3 FR not authorized.

Review round 3 fix (commit c0825410c2eee810aedf130c3a30785841997cb7): L-008-02 separate-signal intermod bullet now says such products are spurious when they fall outside the necessary bandwidth, close or far; table and summary already say outside necessary bandwidth. Focused checks: headings unchanged; coverage 100/100; module quiz 20/6; originality 0; faded-practice 62/62; check:links and check:hints exit 0; content-swift 27 tests 0 failures. Full pnpm test deferred while M1 figure runner is active. Module 8 figure-plan audits pending; AC3 FR not authorized.

PR #1289 Copilot fix (commit c4469c2a731d5987e7b01741c694c6e5e3725391): L-008-01 observation table and audio-rectification clue now say volume-independent interference points to detection after the volume control or in a stage that bypasses it (amplifier input, speaker lead), not outside the audio path. Checks: headings unchanged; coverage 100/100; module quiz 20/6; originality 0; faded-practice 62/62; typecheck, check:schemas, import:check, check:links, check:hints, check:figures, pnpm test exit 0; content-swift 27 tests 0 failures. Module 8 figure-plan audits pending; AC3 FR not authorized.

Owner explicitly chose to add the missing French original quiz translations; previous statements that translation was out of scope are superseded. French translations and their validation remain pending.

Owner-approved French translations completed and reviewed for all M8 original concept checks. On head 4187f398c8ed4607d0429ecf5eeaebf884a71c54, pnpm typecheck/test (283 web tests), check:schemas, import:check, check:links, check:hints and check:figures passed; content-swift macOS 27 tests passed. Three quiet iOS figure audits passed; per-test results in PR #1289. Existing tests do not specifically verify M8 table layout or scrolling at small screen sizes. Real bundled French concept-check rendering was independently exercised by M5 French quiz accessibility tests. No full Apple suite is required for this content-only change.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Improved clarity and teaching flow across both M8 interference lessons and concept checks, including diagnostic clues, emissions and safe troubleshooting; preserved official question text and anchors and translated original French quiz text. Required content and macOS renderer checks plus targeted iOS figure audits passed; per-test details and the M8 small-screen table coverage limitation are recorded in PR #1289.
<!-- SECTION:FINAL_SUMMARY:END -->
