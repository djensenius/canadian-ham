---
id: TASK-97
title: Stabilize mock-exam timer UI test language
status: In Progress
assignee:
  - '@copilot'
created_date: '2026-12-09T14:50:34Z'
updated_date: '2026-12-09T15:00:44Z'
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
- [ ] #1 The timer UI test verifies the running and advancing timer reliably without depending on an unintended inherited language setting.
- [ ] #2 A focused reproduction or test demonstrates the relevant language-state isolation and verifies the fix without weakening timer assertions.
- [ ] #3 Record actual validation and retain the original failed suite evidence; do not treat an isolated retry as a clean full-suite result.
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
<!-- SECTION:NOTES:END -->
