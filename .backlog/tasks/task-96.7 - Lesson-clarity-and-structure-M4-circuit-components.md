---
id: TASK-96.7
title: 'Lesson clarity and structure: M4 circuit components'
status: Done
assignee:
  - '@worker'
created_date: '2026-12-08T02:40:28Z'
updated_date: '2026-12-08T21:09:19Z'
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
- [x] #1 Every lesson in content/lessons/m4-circuit-components is reviewed; unclear wording, weak flow, missing steps or gaps are fixed, and sections are restructured where that helps learners
- [x] #2 Lesson coverage of official questions is unchanged or improved, and every fact stays accurate for Canada
- [x] #3 Original quiz text (round titles, conceptChecks) for these lessons is reviewed and clear in EN and FR, following docs/french-style.md
- [x] #4 Any changed section anchors are updated everywhere they are referenced (quizzes, hints, explanations, apps)
- [x] #5 pnpm typecheck, pnpm test, pnpm check:schemas, pnpm import:check, pnpm check:links, pnpm check:hints and pnpm check:figures pass, and swift test in packages/content-swift passes on macOS
- [x] #6 Notes list the main changes per lesson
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

Owner decision 2026-12-08: translate all missing French original concept-check prompts, choices, feedback and explanations in QZ-L-004-01..03-A from this branch’s final English, preserving correctness and official text. Verify completeness, run focused quiz/schema and affected tests, and preserve explicit fallback fixtures.

Copilot follow-up: relabel L-004-02 overview table column as terminal path (not a current direction), use 'collector and emitter' / 'drain and source' / 'plate and cathode', and add one sentence: NPN and N-channel conventional current enters at collector/drain; PNP and P-channel reverse it. Run focused non-Apple checks only (M3 figure run active).

Follow-up 2: qualify the direction sentence as typical amplifier/switch bias (not universal; FET channels can conduct either way), and triode electron flow as normal operation, not 'always'. Same focused non-Apple checks.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Baseline before edits (worktree at 027edfd5): check-lesson-originality --all 0 issues; coverage 100/100; quizzes 37 files/92 concept checks OK; check-hints 984 OK.

Readability pass done (EN only, fr:null kept, no anchors renamed, figure alt/text equivalents byte-identical, official ISED text untouched).
L-004-01: gain as ratio/dB and attenuator loss; feedback rewritten (negative vs positive, two oscillation conditions: in-phase return and loop gain >= 1, growth limited by stage, oscillator vs accidental oscillation, effects); diode threshold ~0.6-0.7 V Si, symbol description; rectifier half-cycle/pulsating DC/filter capacitor; E12 explained; hum Try-it now gives setup and says ripple is the most likely cause, check wiring/grounding if hum remains.
L-004-02: new 'Three active devices at a glance' table and control-terminals figure moved before NPN arrow text; NPN/PNP layers and polarity; clearer terminal roles and bias/active region; relay flyback diode orientation and turn-off behaviour; JFET reverse bias and cut-off; heated cathode; tube caution: unplug, bleeder may fail or be slow so don't rely on it, discharge per service procedure with an insulated tool, verify with a meter, leave to trained people; added common mistake.
L-004-03: Tolerance ranges section moved before worked examples, percentage-to-fraction step; ohmmeter advice (loose part, fingers off tips; in circuit: power off/unplug/discharge, lift one lead because parallel paths lower the reading).
index.md: learner-facing summary replaces author instruction.
Quizzes: QZ-L-004-02-A-C2 prompt says the JFET keeps conducting at both settings, short of cut-off; QZ-L-004-03-A-C2 says measured out of circuit. Other checks reviewed, unchanged.
Sources: Barkhausen criterion (TI Op Amps for Everyone via Wikipedia); flyback diode (Wikipedia citing Herrick/Wilcher); JFET V_GS(off) device spread (J308 -1 to -6.5 V); CCOHS lockout (CSA Z460-20) discharge and verify; Fluke resistance measurement guide; existing M3 bleeder guidance.
Checks: originality --all 0 issues (15 allow-listed, 0 stale); coverage 100/100; quizzes 37 files/521 refs/92 checks; focused node tests 149 pass after one failure (first C2 wording 'not cut off' tripped the NOT-prompt rule in lesson-faded-practice.test.ts; reworded; this was a real content failure, not flakiness); pnpm typecheck pass (pnpm auto-installed deps); pnpm test exit 0; check:schemas, import:check, check:hints, check:links, check:figures all exit 0; swift test content-swift failed under CommandLineTools (no XCTest module, environment), passed with DEVELOPER_DIR=Xcode: 27 tests 0 failures incl MarkdownLessonContentTests.
Blocked: figure plan not run (no iPhone 17 Pro simulator, host load). Triggered: CanadianHamLessonFiguresUITests testModule4LessonFiguresLightPart1, testModule4LessonFiguresLightPart1NextLesson, testModule4LessonFiguresLightPart2, testModule4LessonFigureDarkSample; also affected: CanadianHamPracticeUITests testLessonTryItRevealFrenchLabelsAndState (L-004-03 Try-it).

Review round 1 (REQUEST CHANGES on fa050065) fixes:
P1 L-004-03 ohmmeter: disconnect every source including batteries; waiting does not prove capacitors empty; verify discharge with a meter; mains/high-voltage isolation and checking left to a qualified person.
P2 L-004-02 tube caution: qualified-only restriction stated first ('leave the cover on'); waiting on bleeder is no proof; qualified technician isolates sources, discharges per service procedure with an inline current-limiting resistor tool rather than a screwdriver (consistent with B-003-019-009 key and M3 l-003-03), meter verification.
P2 L-004-01 oscillation: startup needs loop return larger than the start (gain > 1), noise starts it, gain falls near limits until one trip returns exactly as much (steady). Source: Wikipedia Barkhausen stability criterion ('poles slightly to the right, nonlinearity reduces loop gain').
P2 L-004-01 diode: no sharp threshold; current rises steeply; ~0.6-0.7 V at a few mA for small silicon; datasheets state drop at a stated current. Source: Wikipedia Diode (exponential I-V, no clear threshold; Turner, Electronics Engineer's Reference Book).
P2 L-004-01 E12: nominal vs worst case; 150 ohm -5 % = 142.5 ohm gives ~20.4 mA; 20 mA is a target; check with lowest R and highest source voltage for strict limits.
Checks: originality --all 0 issues; coverage 100/100; quizzes 37/521/92; focused node tests 149/149 pass; pnpm typecheck/test/check:schemas/import:check/check:hints/check:links/check:figures all exit 0; content-swift swift test (DEVELOPER_DIR=Xcode) 27 tests 0 failures. No failures this round.
Outstanding gates unchanged: figure plan Module4 selections, and CanadianHamPracticeUITests.testLessonTryItRevealFrenchLabelsAndState (L-004-03 body changed); L-004-02 figure moved earlier and new table need renderer coverage via the figure plan.

Review round 2 (P2 on e02dfbf5) fix: L-004-01 LED worst case now adds low LED drop example (1.8 V with 142.5 ohms: 3.2 V / 142.5 ohms = 0.02246 A, about 22.5 mA; checked with python) and states strict check uses highest source voltage, lowest in-tolerance resistance, lowest datasheet LED forward drop, within LED and resistor ratings. Nominal 2.1 V / 150 ohm example unchanged. Source: Wikipedia Light-emitting diode (red LED forward voltage 1.63-2.03 V; forward-voltage manufacturing tolerances). Checks: originality --all 0 issues; coverage 100/100; quizzes 37/521/92; focused node tests 149/149; content-tools test 250/250; check:figures, check:hints, check:links pass; content-swift swift test (Xcode DEVELOPER_DIR) 27 tests 0 failures. No failures. Figure plan and testLessonTryItRevealFrenchLabelsAndState still outstanding.

Owner explicitly chose to add missing French original quiz translations. M4 figure plan passed all four selected iOS audits: dark sample 229.007s; light part 1 221.992s, next lesson 236.998s; light part 2 198.004s; exit 0. Five-minute load at launch 9.88; peak load 102.88/45.24/27.19 (1/5/15m); artifacts /var/folders/vn/hq32qlg16_5fnfnkl35k6x0r0000gn/T/canadian-ham-figures-20261208T095721Z/. Separately, iPhone 17 Pro testLessonTryItRevealFrenchLabelsAndState passed 186.965s, 1 test / 0 failures; bundle session files/task-96.7-french-try-it.xcresult. No macOS, tvOS, visionOS or watchOS app tests were run for this content-only branch; the content Swift package passed on macOS. French quiz translations remain pending.

Owner-approved French translations completed and reviewed for all M4 original concept checks. On head 61484cef7ed58d90903a60d0fdb9e6797eb0da03, pnpm typecheck/test (285 web tests), check:schemas, import:check, check:links, check:hints, check:figures, build:web and URL/CSP audit passed; content-swift macOS 27 tests passed. Vite emitted its existing chunk-size warning. Initial French web assertions failed due to whitespace normalization and were corrected; four iOS figure audits and the French Try-it state test passed, with per-test evidence in PR #1285. Real bundled French concept-check rendering was independently exercised by M5 French quiz accessibility tests; no full Apple app suite required for this content/web-test-only change.

Copilot follow-up fixed: L-004-02 overview table column now 'Main current path between' with 'collector and emitter', 'drain and source', 'plate and cathode'; added sentence that the table names terminals, not direction: NPN/N-channel conventional current enters at collector/drain, PNP/P-channel reversed, triode electrons go heated cathode to plate. Anchors, figure, alt text and official text unchanged. Checks: originality --all 0 issues; coverage 100/100; quizzes 37/521/92; check-hints 984 files; focused node tests 149/149; content-tools test 250/250; check:schemas, import:check, check:hints, check:links, check:figures exit 0. Not run: Apple app tests, xbuild, content-swift swift test (coordinator M3 quiet figure run active).

Follow-up 2 fixed: L-004-02 direction sentence now says direction depends on device type and bias; NPN/N-channel collector/drain-to-emitter/source and PNP/P-channel reversal framed as typical amplifier and switch bias, not a fixed rule (FET channel can conduct either way under suitable bias); triode electrons travel cathode toward plate in normal operation, almost no current at cut-off. Neutral table unchanged. Checks: originality --all 0 issues; coverage 100/100; quizzes 37/521/92; check-hints 984; focused node tests 149/149; content-tools test 250/250; check:schemas, import:check, check:hints, check:links, check:figures exit 0. Not run: Apple tests, xbuild, content-swift swift test (M3 quiet figure run active).

Final corrected source cd13a71bc18ad9fe3e1c45335e2e98bf83f64bab internal review APPROVE. Targeted iPhone 17 Pro quiet figure audit testModule4LessonFiguresLightPart2 passed 204.952s, exit 0; launch load 4.12/5.12/5.11, peak 195.49/88.35/43.67, artifacts /var/folders/vn/hq32qlg16_5fnfnkl35k6x0r0000gn/T/canadian-ham-figures-20261208T210310Z/. content-swift macOS swift test passed 27 tests, zero failures with DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer. An initial invocation without that required environment could not build because CommandLineTools lacks XCTest; no test ran. Other non-Apple focused checks are recorded above. No other Apple app platforms run for content-only correction.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Improved clarity and teaching flow across all M4 lessons and concept checks, including measurement and high-voltage safety; clarified transistor/FET current paths and typical bias, preserved official text and anchors, and translated original French quiz text. Required content, web and macOS renderer checks plus targeted iOS figure and French Try-it tests passed.
<!-- SECTION:FINAL_SUMMARY:END -->
