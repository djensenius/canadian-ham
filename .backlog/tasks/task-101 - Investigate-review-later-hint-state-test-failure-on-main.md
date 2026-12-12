---
id: TASK-101
title: Investigate review-later hint-state test failure on main
status: To Do
assignee: []
created_date: '2026-12-12T13:36:15Z'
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
