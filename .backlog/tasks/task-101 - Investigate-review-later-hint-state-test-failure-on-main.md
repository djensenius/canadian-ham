---
id: TASK-101
title: Investigate review-later hint-state test failure on main
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-12T13:36:15Z'
updated_date: '2026-12-12T13:47:37Z'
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
- [ ] #1 Preserve the original failing job and compare representative evidence on the same dependency tree; distinguish a test setup problem from a lost-help-state regression.
- [ ] #2 Keep the hint, lesson-link round trip and persisted-help assertions intact; validate any supported fix with the focused test and CI.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Compare the original failing CI assertion and event timing with the current hint qualification, navigation, and persistence paths; reproduce or otherwise distinguish a product regression from test scheduling. 2. If supported by evidence, make the smallest fix without weakening hint, navigation, timing, or persisted-state assertions. 3. Run focused tests and targeted checks, then record findings and deliver through review and CI.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
The failed main-push job is retained as linked evidence. Later jsdom 31 PR and main runs passed, which does not establish the failure cause. Investigation continues against current main; preserve both the failure and passing evidence.
<!-- SECTION:NOTES:END -->
