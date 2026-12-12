---
id: TASK-96.5
title: 'Lesson clarity and structure: M3 station practice and safety'
status: Done
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:24Z'
updated_date: '2026-12-08T21:02:42Z'
labels:
  - content
dependencies: []
parent_task_id: TASK-96
ordinal: 184000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): a deeper clarity pass over content/lessons/m3-station-practice-safety and the original text in its quizzes (QZ-L-003-*: round titles and conceptChecks). Restructuring may rename or move sections, which changes anchors referenced by quizzes, hints and explanations. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Every lesson in content/lessons/m3-station-practice-safety is reviewed; unclear wording, weak flow, missing steps or gaps are fixed, and sections are restructured where that helps learners
- [x] #2 Lesson coverage of official questions is unchanged or improved, and every fact stays accurate for Canada
- [x] #3 Original quiz text (round titles, conceptChecks) for these lessons is reviewed and clear in EN and FR, following docs/french-style.md
- [x] #4 Any changed section anchors are updated everywhere they are referenced (quizzes, hints, explanations, apps)
- [x] #5 pnpm typecheck, pnpm test, pnpm check:schemas, pnpm import:check, pnpm check:links, pnpm check:hints and pnpm check:figures pass, and swift test in packages/content-swift passes on macOS
- [x] #6 Notes list the main changes per lesson
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read the M3 index, eight L-003 lessons and QZ-L-003-01-A..08-A concept checks against the teaching guide and review rubric.
2. Fix confusing sentences, compressed rules, unexplained jargon, ordering and missing steps lesson by lesson; keep all heading anchors, IDs, coverage, figures, Try-its and faded practice.
3. Verify substantive safety/regulatory wording (dummy load, shock/storm, RF exposure, bandwidth, final-stage DC input) against the ISED bank, docs/exam-facts.md and official sources.
4. Revise concept-check EN text only where clarity improves (fr stays null).
5. Run coverage, quiz, originality, focused content tests, typecheck/test/schemas/import/hints/links/figures and macOS swift test; record results.
6. Commit; leave In Progress pending the figure-plan audit.

Owner decision 2026-12-08 supersedes step 4: translate all missing French original concept-check prompts, choices, feedback and explanations in QZ-L-003-01..08-A from this branch’s final English, preserving correctness and official text. Verify completeness and run focused quiz/schema and affected tests; preserve fallback coverage.

Final Copilot review identified two technical qualifications: scope voltage-times-current heating to the resistive/linear-regulator case and qualify RF ground-conductor impedance as frequency and geometry dependent. Verify against sources, run focused checks and rerun affected figure audits before finalization.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Worker 2026 pass committed in ceb38f6d (branch task-96.5-m3-lesson-clarity). Changed: l-003-01..08 lessons and EN concept-check text in QZ-L-003-01/02/03/04/05/08-A (fr stays null per brief; AC#3 FR not addressed by design). index.md unchanged (already clear). No heading renamed; L-003-03 stored-charge callout and L-003-07 series example/practice moved within their lessons; one new ### callout in L-003-05 inside am-envelope-and-sidebands (hint anchor for B-003-011-010/011 kept). No ::figure blocks, alt text or text equivalents changed.
Fact/safety sources: official bank B-001-016-001..007 (6 kHz 7-25 MHz except 10.1 MHz under 6 kHz; 20 kHz 28-29.7 MHz; 30 kHz 6 m/2 m), B-003-013-009, B-003-012-007/011, B-003-015-001/007, B-003-016/017, B-003-018/019/020/021 keyed answers; ECCC lightning safety overview (canada.ca/en/environment-climate-change/services/lightning/safety/overview.html: disconnect electrical equipment before the storm hits; do not handle electrical equipment during lightning; current follows wires); Health Canada Safety Code 6 wording kept.
Checks (all first-run pass, no reruns): check-lesson-coverage 100/100; check-quizzes 37 files/92 concept checks; module M3 8 files/24 checks; check-explanations 984; originality --all 0 issues, 0 stale; node --test lesson-faded-practice+try-it-answers+check-hints 87/87; check-quizzes+originality+coverage+quiz-rounds tests 91/91; pnpm typecheck/check:schemas/import:check/check:hints/check:links/check:figures exit 0; pnpm test exit 0 (250+23+127+283 pass); swift test content-swift 27 tests 0 failures.
Blocked: figure plan (CanadianHamLessonFiguresUITests M3 L-003-01..08 specs, triggered because lesson Markdown with figure directives changed) not run: missing iPhone 17 Pro simulator and host load; coordinator to run via scripts/run-figure-plan-quiet.sh. Task stays In Progress.

Review fixes (commit 1d6c2e0b): P1 L-003-08 grounding paragraph now separates electrical-safety grounding (material, size, length, routing per adopted CSA C22.1 Canadian Electrical Code / authority having jurisdiction; long or undersized conductors raise fault voltage) from RF impedance; states RF and safety are separate checks. P2 L-003-07 now gives both RBR-4 s.10.2 Basic limit forms (DC input to final RF stage or RF output into matched load) and cross-references L-001-04; whole-radio draw is neither. P2 L-003-05 now cites RBR-4 Schedule I limits below 28 MHz (6 kHz most bands, 60 m 2.8 kHz, 30 m 1 kHz; 10 m 20 kHz) and says the rules limit bandwidth, not FM as such. Source: https://ised-isde.canada.ca/site/spectrum-management-telecommunications/en/licences-and-certificates/regulations-reference-rbr/rbr-4-standards-operation-radio-stations-amateur-radio-service. QZ-L-003-05-A explanations unchanged (accurate: all limits below 28 MHz are 6 kHz or narrower). Checks all first-run pass: coverage, check-quizzes 92 (M3 24), explanations, originality 0 issues, node --test 172/172, typecheck, check:schemas, check:hints, check:links, check:figures, import:check, pnpm test (250+23+127+283), content-swift swift test 27/0 failures. AC#3 limitation: French concept-check strings remain null by design; translations not authorized, so AC#3 left unchecked. Figure plan (CanadianHamLessonFiguresUITests M3 specs via scripts/run-figure-plan-quiet.sh) still blocked; task stays In Progress.

Correction: the review-fix content commit is f7fee3aa6c55fbfc3d92f16d15da2f21b0cae21d (not 1d6c2e0b as written in the previous note).

Re-review P2 fix (commit 8b8bb3febb6f4897ef419e562956aee81f76c88d): L-003-05 line 184 no longer says the rules limit bandwidth 'not FM as such'. It now explains that bands can also restrict emission types: RBR-4 Schedule I condition C21 limits the 60 m channels to 2K80J3E telephony, 2K80J2D data, 60H0J2B RTTY and 150HA1A CW, so FM is not allowed there at any width. It also says to check both bandwidth and emission restrictions, without implying a universal FM ban below 28 MHz. Verified the other notes on bands below 28 MHz (5.67A, 5.80A, 5.142, C6) restrict power or interference, not emission type. QZ-L-003-05-A C3 prose is unchanged: it concerns 80 m, where only the 6 kHz bandwidth limit applies. Source: https://ised-isde.canada.ca/site/spectrum-management-telecommunications/en/licences-and-certificates/regulations-reference-rbr/rbr-4-standards-operation-radio-stations-amateur-radio-service#sA. Checks all passed on the first run: coverage; check-quizzes 92 (M3 24); explanations 984/984; originality 0 issues; node --test 172/172; typecheck, check:schemas, check:hints, check:links, check:figures, import:check and pnpm test (250+23+127+283) all exit 0; content-swift swift test 27 tests, 0 failures; git diff --check clean. Figure plan is still blocked; AC#3 (French) is still unchecked by design. Task stays In Progress.

Copilot PR #1284 finding (thread PRRT_kwDOUxZq_M7BAFHf) fixed in commit ad9028d1fbfd47b05c76039afca7c73549df486f. L-003-01 line 55 now says an SWR meter reports the match at the point where it is inserted. In this chain it sits before the tuner, so it shows the load the tuner presents to the transmitter. A 1:1 reading there does not prove the antenna is matched to its feedline, because high SWR can remain between the tuner and the antenna (see L-006-02). The summary bullet now says the meter measures the match where it is inserted. Checks all passed on the first run: coverage; check-quizzes 92 (M3 24); explanations 984/984; originality 0 issues; node --test 172/172; typecheck, check:schemas, check:hints, check:links, check:figures, import:check and pnpm test (250+23+127+283) all exit 0; content-swift swift test 27 tests, 0 failures; git diff --check clean. Figure plan is still blocked; AC#3 is still unchecked; task stays In Progress.

M3 iOS quiet figure plan passed all nine selected audits, exit 0: dark sample 204.993s; light part 1 201.000s, next lesson 200.992s; part 2 189.001s, next 183.002s; part 3 197.996s, next 180.007s; part 4 203.991s, next 210.005s. Five-minute load at launch 4.03; peak load 122.22/50.97/28.23 (1/5/15m). Artifacts: /var/folders/vn/hq32qlg16_5fnfnkl35k6x0r0000gn/T/canadian-ham-figures-20261208T091926Z/summary.txt and figures.xcresult. No macOS, tvOS, visionOS or watchOS app tests were run for this content-only branch; the content Swift package passed on macOS. AC3 remains unchecked because French concept-check text is null and translation was not authorized; task stays In Progress.

Owner explicitly chose to add the missing French original quiz translations; previous statements that translation was out of scope are superseded. French translations and their validation remain pending.

Owner-approved French translations completed and reviewed for all M3 original concept checks. On head 8599cbc440a69df11756122253cd8f2f7c9fc660, pnpm typecheck/test (283 web tests), check:schemas, import:check, check:links, check:hints and check:figures passed; content-swift macOS 27 tests passed. All nine M3 figure audits passed with per-test evidence in PR #1284. Real bundled French concept-check rendering was independently exercised by M5 French quiz accessibility tests. No full Apple suite is required for this content-only change.

Reopened before merge: final-head Copilot overview requested technical assessment. The changed text states that any voltage-dropping component converts all power to heat and implies every electrically long grounding conductor necessarily has high impedance; both require qualification. PR #1284 remains unmerged.

Final Copilot technical qualifications fixed in commit 3c1c204e4442bc5861e578ba193be4bb6f3c2f7a. L-003-03: voltage-drop-times-current heating is now limited to the linear series regulator. Motors and lamps also drop voltage but turn much of that power into motion or light; the pass element does no such work, so nearly all of its (Vin - Vout) x I_load becomes heat (standard linear/LDO dissipation relation). L-003-08: a long ground wire 'can present' high RF impedance depending on frequency, length and routing, and its terminations; this matches transmission-line behaviour, where a wire near an odd quarter-wavelength is high-impedance at the far end. The electrical-code (CSA C22.1/AHJ) cautions are unchanged. The quiz EN/FR regulator and voltage-drop text was already regulator- or cable-specific, so it is unchanged. Checks all passed on the first run: coverage; check-quizzes 92 (M3 24); explanations 984/984; originality 0 issues; node --test 172/172; typecheck, check:schemas, check:hints, check:links, check:figures, import:check and pnpm test (250+23+127+283) all exit 0; content-swift swift test 27 tests, 0 failures; git diff --check clean. No Apple app tests run; the coordinator runs the targeted quiet figure plan (L-003-03 and L-003-08 figure specs affected by prose only). Task stays In Progress.

Commit 17870c1d7bf0479a8d583bf75ef45da0142aa0e3: L-003-03 now says a motor or lamp 'converts some of that power into motion or light as well as heat', with no efficiency claim (incandescent lamps dissipate most of their power as heat). The linear series regulator near-all-heat statement is unchanged. Focused checks passed on the first run: coverage (Duplicate subsection coverage: none); check-quizzes M3 24; originality 0 issues; node --test 172/172; check:links and check:figures exit 0; content-swift swift test 27 tests, 0 failures; git diff --check clean. No app suites run. Task stays In Progress.

Final corrected M3 head 5674cb3712e1fc41bb9ecacc0cc07ab97225966d internal review APPROVE. Targeted iPhone 17 Pro quiet figure plan passed: testModule3LessonFiguresLightPart2 189.987s and testModule3LessonFiguresLightPart4NextLesson 210.005s, exit 0. Load at launch 7.27/6.35/6.37, peak 124.67/53.04/30.58; artifacts /var/folders/vn/hq32qlg16_5fnfnkl35k6x0r0000gn/T/canadian-ham-figures-20261208T194200Z/summary.txt and figures.xcresult. No other Apple app platforms run for this content-only task; macOS content-swift 27 tests passed.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Reviewed and clarified all M3 lessons and bilingual original quiz text, qualified linear-regulator heat and RF grounding impedance, preserved official text and anchors. Content checks and macOS renderer tests passed; all initial M3 figure audits and both targeted correction audits passed.
<!-- SECTION:FINAL_SUMMARY:END -->
