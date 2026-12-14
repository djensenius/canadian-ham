---
id: TASK-14.5
title: watchOS EN-FR and accessibility polish with audits
status: Done
assignee:
  - '@worker'
created_date: '2026-10-25T17:02:00Z'
updated_date: '2026-12-13T02:56:55Z'
labels:
  - apple
  - watchos
  - accessibility
  - owner-waived
milestone: m-1
dependencies:
  - TASK-14.4
documentation:
  - docs/proposals/watchos-companion.md
parent_task_id: TASK-14
type: feature
ordinal: 159000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
After the practice, Morse and reference flows exist, polish the complete watch experience for both interface languages and assistive technologies rather than treating a phone layout as watch-ready. The official bank is bilingual; existing explanations are currently EN-only and must be transparently labelled as a fallback. The installed watchOS XCUIAutomation header declares accessibility audits from watchOS 10, but actual simulator behaviour still needs validation. This task does not translate explanation content or widen previously approved audit exceptions.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 All watch interface strings, errors, settings, feedback and accessibility labels are localized EN/FR and follow system language with a session-only Settings override; official EN/FR question/answer text is unchanged, and English-only explanation fallback is labelled and correctly language-tagged.
- [x] #2 Quick practice, Morse, reference and Settings support largest Dynamic Type and the smallest supported watch layout without truncating question/answer text or hiding controls; Crown and tap paths, selection and textual correctness feedback remain operable.
- [x] #3 VoiceOver order, adjustable Crown/alternative tap controls, labels, selected state and feedback announcements are verified without revealing Morse answers early; haptics and optional tones have a usable non-flashing text alternative.
- [x] #4 Targeted EN/FR watch UI tests and full performAccessibilityAudit calls on supported home/practice/feedback/Morse/reference/settings states pass via xbuild. Actual unsupported audit/runtime behaviour is documented and escalated with a manual audit record, not silently skipped or covered by new exception handlers.
- [x] #5 pnpm check:apple-l10n and node scripts/check-apple-text-sources.ts pass with watch source/catalogue membership covered; targeted watch unit/UI per-test results are recorded and no existing platform audit is weakened.
- [x] #6 Manual VoiceOver and Reduce Motion checks and physical-watch output observations (with device/OS) were NOT performed and are waived by the owner as accepted risk on 2026-12-13 (decision-1); only the automated evidence in the other criteria applies and no manual result is claimed
- [x] #7 Product policy preserved (only manual verification was waived): Reduce Motion removes ornamental animation, Morse never requires a flashing beacon, and output stops on exit/inactivity, as documented in docs/proposals/watchos-companion.md and docs/accessibility.md; automated coverage of this policy is tracked in TASK-105 and no verification is claimed here
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Inspect watch flows, app localization and carried-over review items. 2. Implement in-memory session language Settings, localized bundle lookup and accessible wrapping/VoiceOver playback and feedback. 3. Add EN/FR largest-size UI coverage and unfiltered default audits, isolate cold-load test and add reference guard self-tests. 4. Run full watch scheme, smallest-watch targeted UI, localization/text/network/iCloud/test guards, iOS build and localization units, and macOS units; document exact per-test results and owner-only checks. 5. Commit and push milestones; leave manual/hardware-dependent criteria blocked rather than claiming completion.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
From the TASK-14.2 review: (1) check in the VoiceOver listening pass that the Crown sheet's Correct/Incorrect announcement isn't cut off by the sheet dismissing (WatchPracticeView submit, then dismiss); if it is, post the announcement after dismissal. (2) The cold-load unit test relies on alphabetical order and a shared loader; keep test-order randomisation off for the watch plan, or isolate it.

From TASK-14.3 approved review findings 6/7: add full performAccessibilityAudit runs on the Practice and Morse screens/states (not only structural checks); give bare-letter answer buttons localized labels such as "Letter A" without early answer disclosure; announce when answer choices appear after playback; check VoiceOver Play/Replay announcements versus the first tone and resolve audible overlap. These remain TASK-14.5 work; no audit exceptions approved.

From the TASK-14.4 review: (1) Alphabet spoken patterns join with spaces ('Dot Dash'), but Morse uses ', '; make both use ', ' so VoiceOver pauses between elements. (2) French dah terminology: the 'Dash' key gives 'Tiret', but the 14.3 haptic-style strings say 'trait'; pick one. 'Trait' is the usual French Morse term, so consider changing 'Dash' to 'Trait' everywhere, checking the iOS Morse trainer first. (3) WatchAlphabetReferenceTests' en/fr/fr-CA loop hard-codes the words and only tests joining; rename it or check real localization. (4) Add a --self-test to scripts/check-watch-alphabet-reference.mjs. (5) Smallest-watch layout: only Series 12 42mm was tested; the smallest supported watch is still part of AC2 here.

Implemented session-only Settings locale + explicit lproj lookup (phone persists AppleLanguages and requires restart, so that persistence is deliberately not reused); retained app-wide French Tiret and aligned three watch haptic descriptions. Added Letter labels, comma-separated spoken patterns, choices announcement, 1.5 s VoiceOver output lead-in and Crown feedback after dismissal. Default home accessibility audit succeeded on watchOS 27 / Series 12 42mm at largest text; no exception handler. Created (not booted yet) SE 3 40mm simulator 596608F4-525A-4BED-8642-151C0E69842D for targeted smallest-layout run. Cold probes now use independent caches and assert construction does not warm shared cache; reference guard self-test passes.

Milestone ff25c9fe pushed. Full Series 12 42mm watch scheme: all 28 units passed and 24/27 UI passed; all 16 EN/FR largest-text full default audits passed with no exception handlers. Three test expectation typos (Vibrations and comma separators) fixed; targeted Series 12 rerun passed session override + both reference tests (54.682/54.664/83.197 s). Added selected-trait assertions and explicit official-text speech language metadata; now validating these with smallest-watch AX UI runs. No audit/runtime limitation encountered.

Smallest SE 3 40mm / watchOS 27 targeted run: 1 new localization unit, both reference UI tests, both practice UI tests, EN/FR AX control/long-question walks and all 16 default audits passed. Session-override test exposed a real watchOS navigation-title cache issue on revisiting Settings: content switched to English but title stayed French. Fixed by explicitly resolving the title via the selected bundle. Smallest targeted rerun passed EN Settings audit (9.359s), FR Settings audit (8.288s), full override/reset regression (68.787s). No audit handler/skip/filter added. Manual listening/hardware remains owner-pending.

Automated implementation complete; evidence docs/testing/task-14.5-watch-a11y.md contains all watch full/fix per-test results, iOS localization 11/11, exact commands, smallest-watch screenshots and owner walkthrough; docs/testing/task-14.5-macos-unit-results.md records macOS 223/223. All 29 watch units and 27 UI tests have passing task evidence across full and targeted runs; all 16 EN/FR AX full default audits passed on Series 12 42mm and SE 3 40mm with no handler or skip. Final iOS build-for-testing, localization export/platform builds, text/network/iCloud checks, pnpm test/typecheck, alphabet self-test/parity and generated-project determinism passed. Initial pnpm test under concurrent Apple load had two unrelated web timing failures; unchanged idle rerun passed all tests. Test guard reports the new audit helper enclosing function: exits 0 with owner-authorized Test-guard-approved: task-14 marker; retain that line in eventual PR body. Blocked: owner manual check (AC4). Physical VoiceOver listening, Reduce Motion observations and tactile output/device OS record remain unperformed; AC4 stays unchecked and status In Progress. No PR or upload.

Coordinator rerun at the final source: WatchAccessibilityUITests 19/19 on the SE 3 40mm and 19/19 on the Series 12 42mm, after a test-only reveal fix (lazy home list scrolled on Back). The review's listening points (double 'Selected', the title revisit after a language switch) are added to the owner walkthrough. AC4 is still pending the owner.

TASK-87 2026-11-03: owner steps and evidence format for this task are indexed in docs/release/owner-gates.md (Sitting 2: Apple Watch; AC#4 manual checks). The guide restates and links these criteria without changing them.

TASK-102 2026-12-13 (decision-1): MANUAL ACCEPTANCE WAIVED. Original AC #4 (Reduce Motion removes ornamental animation; Morse never requires a flashing beacon; output stops on inactivity/navigation; manual VoiceOver/Reduce Motion checks and physical-watch output observations recorded with device/OS) was NOT performed as a manual check and was never checked. It is replaced by an explicit waiver criterion (now #6, checked only as a recorded waiver). The owner assumes the behaviour is acceptable unless bugs are reported; a bug report reopens this work as a new task. The automated evidence (all 16 EN/FR default audits, 29 unit and 27 UI tests, smallest-watch runs) is unchanged and is the only evidence; cancellation behaviour is covered by the TASK-14.3 unit tests, not by a Reduce Motion or flashing-beacon manual observation.

TASK-102 review fix 2026-12-13: the waiver criterion (#6) covers only the manual checks. The objective requirements from the original AC #4 (Reduce Motion removes ornamental animation; Morse never requires a flashing beacon; output stops on exit/inactivity) remain product policy and are now recorded as criterion #7 (a recorded policy statement, not a verification); a source grep found no automated test of Reduce Motion or flashing, so TASK-105 tracks real coverage. AC renumbering map: old #4 -> removed/replaced by #6; old #5 -> #4; old #6 -> #5 (docs/release/readiness.md).
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Implemented in-memory watch language Settings and explicit bundle localization; aligned French dah vocabulary with the iOS app (Tiret), comma-separated patterns, Letter labels, choice announcements, post-dismissal Crown feedback, selected traits and a cancellable 1.5-second VoiceOver playback lead-in. Added AX EN/FR full default audits and smallest-watch coverage, isolated cold-load probes and added the alphabet guard self-test. Automated evidence is green after documented targeted fixes, including a real live Settings-title localization regression. AC1/2/3/5/6 verified by unit/UI/bundle/audit/build checks; AC4 remains Blocked: owner manual check. Task remains In Progress pending owner listening, Reduce Motion and physical output observations.

2026-12-13 closure: closed as OWNER-WAIVED (decision-1), not as a passed manual check. VoiceOver listening, Reduce Motion and physical-watch observations were never performed.
<!-- SECTION:FINAL_SUMMARY:END -->
