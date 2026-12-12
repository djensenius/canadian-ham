---
id: TASK-101
title: Investigate review-later hint-state test failure on main
status: Done
assignee:
  - '@copilot-worker'
created_date: '2026-12-12T13:36:15Z'
updated_date: '2026-12-12T14:08:54Z'
labels:
  - web
  - ci
dependencies: []
references:
  - >-
    https://github.com/djensenius/canadian-ham/actions/runs/48980255595/job/150651652897
  - https://github.com/djensenius/canadian-ham/pull/1094
priority: high
type: bug
ordinal: 202000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
After the npm development update, exact-head PR CI and canonical local tests passed, but the main push failed in App.test.tsx:1854: keeps helped state across the lesson link in review-later mode. Persisted lastAnsweredWithHelp was false, expected true. Isolate whether the pinned dependency update, timing/scheduler behavior, or a product bug causes it. The failure predates the jsdom 31 test fixture change.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Preserve the original failing job and compare representative evidence on the same dependency tree; distinguish a test setup problem from a lost-help-state regression.
- [x] #2 Keep the hint, lesson-link round trip and persisted-help assertions intact; validate any supported fix with the focused test and CI.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Compare the original failing CI assertion and event timing with the current hint qualification, navigation, and persistence paths; reproduce or otherwise distinguish a product regression from test scheduling. 2. If supported by evidence, make the smallest fix without weakening hint, navigation, timing, or persisted-state assertions. 3. Run focused tests and targeted checks, then record findings and deliver through review and CI.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
The failed main-push job is retained as linked evidence. Later jsdom 31 PR and main runs passed, which does not establish the failure cause. Investigation continues against current main; preserve both the failure and passing evidence.

Original jsdom 30 main CI failure: screenshot in log shows Scope: All questions, Question 1 of 10 and disabled Submit while the test expected a one-question Due review. A controlled delayed-bank scenario on current jsdom 31 reproduces that observable state, not the exact historical scheduling. A premature start previously failed before bank readiness and the later auto-start created an all-questions set; test helper now waits for the bank and verifies due scope and submission. Practice controls are unavailable while the active bank/session loads and a localized status is shown. Bank failures persist independently of storage errors, stop loading indicators and clear on course change; tests cover early failure, localization, storage errors, stale-bank cancellation and navigation. The full App suite initially failed the existing hint-availability test at Scope: Due review after controls were correctly disabled; its early-start setup was fixed to use the ready helper. On final source head 87836031eafb448387889320579e949ee2fe3abb App.test.tsx 145/145, full pnpm test, pnpm typecheck, pnpm build:web, and web URL/CSP audit passed. The two early focused error-regression trials were stopped at 120 s and 30 s; the latter reached ~25 GiB RSS while formatting a failed DOM assertion; the assertion was corrected. Intentional pre-fix regressions failed as expected. Test guard self-test and diff passed. Initial workspace typecheck lacked tsc in other packages; frozen install restored missing worktree dependencies, then the checks passed. No Apple suites: web-only change.

Historical-dependency control: on isolated evidence branch task-101-jsdom30-evidence commit 0729a580924c1bfd0aa3d30d37a344e0d52111e4, original main ce62f3ca plus pre-fix test-only commit 9901ae46, frozen install and jsdom 30.1.3 confirmed, lockfile blob 75f9bea851f0a87dea5cae91ef8d492e93007188 identical to original CI. The controlled delayed-bank reproducer passed (1 selected, 138 skipped), matching the original CI snapshot: all-questions set, disabled submit and unchanged unhelped record. This local macOS run confirms a plausible mechanism on the original dependency tree, not the exact CI sequence on Linux. Evidence branch preserves the old buggy outcome and must not be merged.

Merged #1444 at 2c643f0206fe65fcbf0c33c670dae1e39430695a after exact-head internal approval, Copilot approval recommendation and green CI 48983222284 / Test guard. The original CI snapshot establishes that the expected due-review set had not been submitted; a deterministic delayed-load control on its exact jsdom 30 lockfile supports a product/test-setup race, while the precise historical timing remains unproven. Canonical pnpm typecheck, pnpm test (314 web and 23 Morse), pnpm build:web, and URL/CSP audit passed; post-merge main CI 48983468340 passed Node and Swift jobs. No Apple app suites: web-only change.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Investigated the review-later CI failure and shipped #1444 to prevent premature practice scope changes while the active bank loads, preserve independent bank failures, and strengthen due-review submission and hint-state tests. Original-dependency reproducer matched the CI symptom without claiming its exact historical sequence. Focused, full web, PR and post-merge checks passed.
<!-- SECTION:FINAL_SUMMARY:END -->
