---
id: TASK-97
title: Stabilize mock-exam timer UI test language
status: In Progress
assignee:
  - '@copilot'
created_date: '2026-12-09T14:50:34Z'
updated_date: '2026-12-09T14:54:51Z'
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
