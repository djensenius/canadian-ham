---
id: TASK-96.9
title: 'Lesson clarity and structure: M5 basic electronics'
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-08T02:40:33Z'
updated_date: '2026-12-14T02:47:46Z'
labels:
  - content
milestone: m-2
dependencies: []
parent_task_id: TASK-96
ordinal: 188000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): a deeper clarity pass over content/lessons/m5-basic-electronics and the original text in its quizzes (QZ-L-005-*: round titles and conceptChecks). Restructuring may rename or move sections, which changes anchors referenced by quizzes, hints and explanations. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Every lesson in content/lessons/m5-basic-electronics is reviewed; unclear wording, weak flow, missing steps or gaps are fixed, and sections are restructured where that helps learners
- [x] #2 Lesson coverage of official questions is unchanged or improved, and every fact stays accurate for Canada
- [x] #3 Original quiz text (round titles, conceptChecks) for these lessons is reviewed and clear in EN and FR, following docs/french-style.md
- [x] #4 Any changed section anchors are updated everywhere they are referenced (quizzes, hints, explanations, apps)
- [x] #5 pnpm typecheck, pnpm test, pnpm check:schemas, pnpm import:check, pnpm check:links, pnpm check:hints and pnpm check:figures pass, and swift test in packages/content-swift passes on macOS
- [x] #6 Notes list the main changes per lesson
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read guides (teaching guide, rubric, french-style, lessons/hints READMEs) and the six M5 lessons, index and QZ-L-005-0x concept checks.
2. Fix confusing sentences, overcompressed rules, unexplained jargon, ordering and missing steps; keep heading anchors, IDs, official text, worked-example structure, faded practice, Try-its and figures (no figure text changes unless needed).
3. Add safety/model caveats where scout leads are confirmed (battery current sharing, S-meter stable path, inductor coupling, mains measurement), verified against authoritative sources.
4. Review concept-check text in QZ-L-005-01..06-A (English, fr:null preserved).
5. Run focused content tests, coverage/quiz/originality, pnpm typecheck/test/check:schemas/import:check/check:hints/check:links/check:figures, swift test in packages/content-swift.
6. Commit, record notes; keep In Progress while figure plan blocked.

7. Owner chose to translate missing French original concept-check fields. Translate all M5 null French fields faithfully, update the two real-M5 French iOS quiz assertions while preserving accessibility audits and explicit fallback fixtures, then run focused checks and request review.

8. Integration maintenance 2026-12-13 (PR #1286): ordinary merge of pinned main dc3cfe78e93541f4a2405335e6a2434928599e8c into task-96.9-m5-lesson-clarity at 91ca7ee7b652f137c4be9105809d1494a4c23a49 (no rebase/reset/force-push). Resolve any task-file conflict with the branch version via CLI only. Review the shared CanadianHamExamToolsUITests.swift so main's localized expectations and the M5 quiz assertions both survive. Verify main's four B-005 precision hints (006-007, 008-003, 008-009, 008-010), B-001 hints/rationales, About/status and guard files are byte-identical to main; confirm held PR #1472 B-005 explanation edits stay absent. Assign milestone m-2 (Engineering complete) after the merge brings it in. Run content/web checks once and macOS content-swift swift test; no xbuild/Apple runs. Figure Code=-56 gate and full iOS merge-batch gate stay open; task stays In Progress.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Content commit 0db843f3a385116cbb739645e3b793782f45dd42 on task-96.9-m5-lesson-clarity.
Per lesson: L-005-01 charger example now a units-only label read (no power duplication with L-005-02), faded practice converts mA to A; memory-trick limit clarified; conductor/semiconductor/carbon split; voltage analogy moved into voltage drop; series drops add to supply; coax repetition trimmed. L-005-02 explains wheel forms, defines E12 and continuity test, separates whole-radio supply power from final-stage DC input (no 250 W number). L-005-03 parallel examples reordered (equal cases, then product-over-sum, then unequal), current-sharing steps shown, Ah/Wh defined first, battery pairing safety added, divider formula before example with ideal-source and loading explanation, power-sharing conditions, power section reordered, non-inductive dummy-load resistors. L-005-04 cycle, LF/MF/HF/VHF ranges, wavelength reason, harmonic example, dB section restructured with new S-meter subsection and stable-path assumption, worked formulas 10-3 and -10+3. L-005-05 steady-DC behaviour, units, coupling assumption before table, L and C construction directions, dielectric, electrolytic reverse-voltage reason, reactance unit and Xc reason, choke/bypass, RLC and resistor/bandwidth point together. L-005-06 magnetic-field section reordered, laminations and RMS defined, VA vs W for rectifier loads, do-not-open plug-in supply, RF wattmeter rating, meter current-mode steps, fuse protects meter not user, de-energized resistance/continuity, CAT rating and mains cautions. index.md L-005-03 title fixed. Concept checks: QZ-01 C2 no longer uses continuity before definition; QZ-02 C1/C3 and QZ-04 C1 wording clarified. Removed stale L-005-04 originality allow-list entry (checker demanded it after dB rewrite).
Checks (all pass, no failures or reruns): lesson coverage 100/100; originality --all 0 issues, 0 stale; lesson-faded-practice 61/61; try-it-answers+check-hints+check-quizzes+originality+coverage tests 111/111; check-quizzes 37 files/92 concept checks; check-explanations 984; pnpm typecheck, pnpm test, check:schemas (61/61), import:check, check:hints, check:links, check:figures all exit 0; content-swift swift test 27 XCTests 0 failures.
Sources: Battery University BU-302 (match type/voltage/capacity, never mix, weak cell); Fluke continuity guide (test de-energized); Wikipedia Multimeter/IEC 61010 CAT categories and meter fuses; CCOHS electrical safety (mains can kill, qualified people, lockout); ITU band designations.
Blocked: figure gate not run (missing iPhone 17 Pro simulator, host load). Triggered: CanadianHamLessonFiguresUITests testModule5LessonFiguresLightPart1, Part2, Part3, Part3NextLesson, Part4, Part5, testModule5LessonFigureDarkSample, testLessonFigureTextEquivalentsStartCollapsedAndExposeEachRowOnce; CanadianHamPracticeUITests testOhmsLawLessonFiguresAndAccessibilityLight/Dark (via scripts/run-figure-plan-quiet.sh). Also consider testOhmsLawWheelFitsAndEnlargesAtLargestAccessibilityTextSize and the L-005-04 Try-it reveal audits (L-005-04 grew; 'shortest Try-it lesson' comment may be stale).

Review fixes commit dc116ab5f38745c300917c266b71db8002798bdc: L-005-06 VA vs real power and power factor, resistive-load qualifiers on transformer worked examples and Try-it 1; L-005-03 dummy-load guidance (stray reactance depends on construction and frequency; maker RF, frequency-range, power and duty ratings). Sources: OpenStax University Physics Vol 2 §15.4 (power factor cos phi), EEPower resistor inductance (all real resistors have construction-dependent parasitic inductance, significant at high frequency). Checks all pass first run: coverage 100/100; originality 0 issues 0 stale; focused content tests 172/172; check-quizzes 37/92; check:hints, check:links, check:figures, check:schemas exit 0; content-swift 27 XCTests 0 failures. Figure gate still blocked; same selections as before.

Re-review low fix commit be51ebdc5548478bc9e5d9ad32f869ea7b8e9d17: L-005-03 dummy load now matches the transmitter's design impedance, usually 50 ohms. Checks all pass first run: coverage 100/100; originality 0 issues/0 stale; focused content tests 172/172; check-quizzes 37/92; check:hints, check:links, check:figures, check:schemas exit 0; content-swift 27 XCTests 0 failures. Figure gate still blocked.

Review fix (commit 7b05283b611adfcfac1a18f63f8e988f3cce97bf): restored L-005-01 headings 'Faded practice/Check your work: finish a label power check' (8.0 V x 2 200 mA = 17.6 W) as a signposted optional lesson 2 preview so legacy #faded-practice-finish-a-label-power-check and #check-your-work-finish-a-label-power-check links resolve; no web alias added, avoiding conflict with TASK-96.1's unmerged alias code. New MarkdownContent.test.tsx test pins both anchors (failed against prior lesson text, passes now). L-005-02 now says the Basic limit applies to final-stage DC input when expressed as DC input, noting SSB PEP and non-SSB carrier-power alternatives (docs/exam-facts.md, RBR-4 s.10). Checks: web MarkdownContent 40/40; content-tools focused 172/172; originality 0 issues; coverage 100/100; check-quizzes 521 refs/92 checks; check:hints/links/figures/schemas pass; typecheck pass; pnpm test pass (250, 23, 127, 284; 0 fail); import:check pass; content-swift 27 tests 0 failures. Figure plan and Ohm's-law audits still not run (blocked); task stays In Progress.

Owner decision: translate missing French original lesson quiz fields. M5 figure run: 8/9 passed; testModule5LessonFiguresLightPart4 timed out with accessibilityAudit Code=-56 after 236.981s; isolated quiet rerun passed in 226.017s. Peak loads 122.99/58.63/47.38 and 101.06/47.40/27.86. Cause unproven; linked to #1257. Details and artifact locations in #1286. Outstanding: text-equivalent figure audit and L-005-04 Try-it audit.

French concept checks commit e295c2eb4e7ed6bff043a0221730a8ea2fce133a: translated all 170 null FR fields (17 checks: prompt, 4 choices, 4 feedback, explanation) in QZ-L-005-01..06-A per docs/french-style.md and official ISED French terms (exactitude, fidélité de mesure (précision), résolution, condensateur de filtrage, unités S, CC); IDs/answers/EN unchanged. CanadianHamExamToolsUITests French concept-option light/dark tests now assert real French prompt, choice A, feedback and explanation (audits, handlers, method names unchanged); LocalizationCatalogTests fallback fixture untouched. Checks (first run, no failures): check-quizzes 37 files/521 refs/92 checks; originality --all 0 issues/0 stale; coverage 100/100; check-quizzes+faded-practice tests 84/84; content-tools 250/250; web 284/284; check:schemas 61/61; typecheck, import:check, check:hints exit 0; test guard passed; swiftc -parse OK. Not run (coordinator Apple lane): the two French UI tests, content-swift swift test.

Fix commit b0964c0ee5fb6f7807e14847d1d8212de64d264c: QZ-L-005-03-A-C1 FR feedback now uses plural 'branches parallèles' so 'lesquelles' agrees (Copilot #1286). French concept-option UI tests failed at line 411 (prompt over XCTest 128-char identifier subscript limit; dark 129.003s, light 128.993s; English correct, Try-it and wheel tests passed); the prompt check now uses exact NSPredicate label == prompt; assertion and audits unchanged. Checks: check-quizzes 37/521/92; check-quizzes tests 23/23; originality 0 issues/0 stale; check:schemas 61/61; swiftc -parse OK; test guard passed (HEAD~1..HEAD and 8acf7e76..HEAD). Outstanding: rerun the two French UI tests on iOS.

Owner-approved French translations and iOS assertions reviewed. On head dac556df67d954693fab5c088f326b40426078ce, pnpm typecheck/test (284 web tests), check:schemas, import:check, check:links, check:hints, check:figures, build:web, URL/CSP audit and macOS content-swift 27 tests passed; Vite reported its existing chunk-size warning. Corrected iOS quiz tests passed: English correct dark 193.056s and light 164.912s, French incorrect dark 153.011s and light 152.989s; French tests initially failed due to the overlength XCTest identifier and were fixed. L-005-04 Try-it dark 228.000s/light 204.005s and wheel largest-text 384.003s passed; text-equivalent figure audit 358.011s passed. Initial figure plan: eight passed, one Code=-56 timeout then passed isolated; cause unproven, tracked #1257. Per-test figure results in PR #1286. Full iOS suite remains required in the Apple merge batch.

Integration maintenance 2026-12-13 (PR #1286): ordinary merge commit 56d8a72cd28863cabe43d48d38213b79ff06de69 (parents 8ea10e11afd6804047345d379b05e955c7eebc40 = old head 91ca7ee7b652f137c4be9105809d1494a4c23a49 plus task activation, and pinned main dc3cfe78e93541f4a2405335e6a2434928599e8c); no rebase/reset/force-push. Merge was automatic with no conflicts (none in .backlog/; main did not touch this task file). Only shared path apps/apple/CanadianHamUITests/CanadianHamExamToolsUITests.swift auto-merged in non-overlapping hunks: the branch-side delta is identical against main and the main-side delta (NBSP French score/help labels, quiz-scroll settle loop, study-sheet label, calculator English-after-French test) is identical against the old branch; audits/handlers/helpers unchanged. Merge differs from main only in the 17 branch-authored paths, each byte-identical to the branch tip apart from the shared test file; all 496 main-only paths are byte-identical to main, including B-005 hints b-005-006-007 (bd3a110a), b-005-008-003 (9fd676d7), b-005-008-009 (f994fc96), b-005-008-010 (a2fbdc68) with 2 levels each and anchors power-ratings-and-heat / decibels-as-power-ratios, which resolve in the M5 lessons. Held PR #1472 B-005 explanation edits (4779c86a) are absent: b-005-001-011, 009-006, 011-003, 011-010 match base and main; the old branch authored no hint or explanation changes. Milestone set to m-2 (Engineering complete) after the merge brought it in. Checks on merge 56d8a72c, all first run, no failures: pnpm install --frozen-lockfile --offline (lockfile unchanged); pnpm typecheck; pnpm test (253, 23, 127, web 315 pass); check:schemas 61/61 (2071 targets); import:check; check:links; check:hints (984); check:figures (39); check:coverage 100/100; check:quizzes 37 files/521 refs/92 checks; check:explanations 984/2952; originality --all 0 issues/0 stale; build:web (existing Vite chunk-size warning) plus reference-sheet gate; web audit:urls URL/CSP passed; main's test guard self-test and dc3cfe78...HEAD passed; macOS packages/content-swift swift test 27 XCTests 0 failures. Not run: xbuild, Apple targeted or full suites, figure plan. Gates still open: original M5 figure Code=-56 timeout (#1257, not fixed or cleared by these checks), targeted iOS CanadianHamExamToolsUITests selections on the merged file, full iOS merge-batch suite, PR #1286 CI and Copilot review. Status stays In Progress.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Improved clarity and teaching flow across all M5 lessons and concept checks, including electrical safety, power and AC concepts; preserved official question text and translated original French quiz text. Required content, web and macOS renderer checks plus targeted iOS quiz, Try-it and figure tests passed. Earlier assertion failures and one failed-then-passing figure timeout are documented in PR #1286 and #1257; full iOS merge-batch validation remains pending.
<!-- SECTION:FINAL_SUMMARY:END -->
