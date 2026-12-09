---
id: TASK-97
title: Stabilize mock-exam timer UI test language
status: Done
assignee:
  - '@copilot'
created_date: '2026-12-09T14:50:34Z'
updated_date: '2026-12-09T15:11:43Z'
labels: []
dependencies: []
priority: high
type: bug
ordinal: 199000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
The reference-sheet merge-train iOS default suite failed testMockExamCalculatorKeepsAnswersHittableAndTimerRuns. The captured accessibility hierarchy shows the timer running in French (11 seconds elapsed), while the test searched for the English label; an isolated retry passed. Determine why the test launched in French and make the test deterministic without masking a real timer failure. Evidence is recorded on PR #1290; the failed train is not green.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The timer UI test verifies the running and advancing timer reliably without depending on an unintended inherited language setting.
- [x] #2 A focused reproduction or test demonstrates the relevant language-state isolation and verifies the fix without weakening timer assertions.
- [x] #3 Record actual validation and retain the original failed suite evidence; do not treat an isolated retry as a clean full-suite result.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Pin the timer test UI language and locale to English without changing its assertions. 2. Add a controlled French-to-English regression if feasible. 3. Run targeted tests on a new disposable simulator and the test guard; record results and retain failed-train evidence.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Pinned English UI language and locale for the timer scenario. A separate controlled regression selects French in Settings, verifies a French Settings relaunch without reset, then runs the same timer, calculator, and hittability assertions with the English launch. The exact cause of the train language inheritance remains unproven.

PR #1290 original full train remains FAILED: hierarchy showed “Minuterie en marche, 11 secondes écoulées” with a pause button while the test searched English “Timer running”; its isolated retry passed and is not a clean full-suite result.

Validation: created fresh disposable simulator A3535633-9E61-4307-A76E-26D489E6D603 (iPhone 17 Pro, iOS 27.2); deleted only that simulator after testing. Exact command: XBUILD_KEEP_SIMS=1 DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer xbuild -project apps/apple/CanadianHam.xcodeproj -scheme CanadianHam -testPlan CanadianHamDefault -destination 'platform=iOS Simulator,id=A3535633-9E61-4307-A76E-26D489E6D603' -parallel-testing-enabled NO -only-testing:CanadianHamUITests/CanadianHamExamToolsUITests/testMockExamCalculatorKeepsAnswersHittableAndTimerRuns -only-testing:CanadianHamUITests/CanadianHamExamToolsUITests/testMockExamCalculatorTimerUsesEnglishAfterFrenchPreference test CODE_SIGNING_ALLOWED=NO. Results: testMockExamCalculatorKeepsAnswersHittableAndTimerRuns passed (81.428 seconds); testMockExamCalculatorTimerUsesEnglishAfterFrenchPreference passed (82.369 seconds); Executed 2 tests, with 0 failures (0 unexpected) in 163.797 seconds; ** TEST SUCCEEDED **. No full suites or other platforms run; iOS-only UI test change.\n\nnode scripts/check-test-guard.mjs --self-test: test-guard self-test passed. node scripts/check-test-guard.mjs --base origin/main --head HEAD: Test guard passed: no guarded changes found in be2de3890a034a41367c72963adf7d88946ec95b...HEAD. git diff --check origin/main...HEAD: passed with no output. Source commit f7193d4f657b418c5eadd0ccace0660da700c786.

Review fix: registered a teardown block before French preference can be changed. It launches the existing reset helper with English UI and Home, waits for Home as evidence reset ran, and terminates the reset app even on assertion failure. The reset-on-launch path removes saved AppleLanguages and progress-store files. Timer, calculator and hittability assertions remain unchanged. An artificially failing test was not run; the teardown is registered unconditionally for XCTest failure paths.

Validation on fresh disposable iPhone 17 Pro 13636B5D-E7D7-4106-928E-6463AA7C31AF: XBUILD_KEEP_SIMS=1 DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer xbuild -project apps/apple/CanadianHam.xcodeproj -scheme CanadianHam -testPlan CanadianHamDefault -destination 'platform=iOS Simulator,id=13636B5D-E7D7-4106-928E-6463AA7C31AF' -parallel-testing-enabled NO -only-testing:CanadianHamUITests/CanadianHamExamToolsUITests/testMockExamCalculatorKeepsAnswersHittableAndTimerRuns -only-testing:CanadianHamUITests/CanadianHamExamToolsUITests/testMockExamCalculatorTimerUsesEnglishAfterFrenchPreference test CODE_SIGNING_ALLOWED=NO. testMockExamCalculatorKeepsAnswersHittableAndTimerRuns passed (72.482 seconds); testMockExamCalculatorTimerUsesEnglishAfterFrenchPreference passed (90.347 seconds); Executed 2 tests, with 0 failures (0 unexpected) in 162.830 seconds; ** TEST SUCCEEDED **. Test log shows Home wait during Tear Down. Post-run reading only the disposable app preference plist showed AppleLanguages absent: True. simctl get_app_container returned code 405 because simulator was shutdown; no boot was needed. Deleted and confirmed removal of the disposable simulator.\n\nnode scripts/check-test-guard.mjs --self-test: test-guard self-test passed. node scripts/check-test-guard.mjs --base origin/main --head HEAD: Test guard passed: no guarded changes found in be2de3890a034a41367c72963adf7d88946ec95b...HEAD. git diff --check origin/main...HEAD passed with no output. Review fix source commit e32ad258b979f001b5e4f58778c43877fa6da208. No full suites or other platforms run; original PR #1290 train remains failed.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Pinned English for the timer scenario and added a French-preference-to-English regression with reset teardown. Both targeted iOS tests and test guard passed on a disposable simulator; ordinary failure-path teardown was not artificially exercised. The original reference-sheet full suite remains failed and its exact inherited-language cause is unproven; a new full merge-batch gate is required.
<!-- SECTION:FINAL_SUMMARY:END -->
