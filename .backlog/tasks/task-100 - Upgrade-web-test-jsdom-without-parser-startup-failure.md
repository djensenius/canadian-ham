---
id: TASK-100
title: Upgrade web test jsdom without parser startup failure
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-12T13:34:07Z'
labels:
  - web
  - dependencies
dependencies: []
references:
  - https://github.com/djensenius/canadian-ham/pull/1090
priority: medium
type: bug
ordinal: 202000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Dependabot #1090 proposes jsdom 31.0.0, whose locked parser combination crashes while initializing Vitest. Replace that attempted update with the current compatible jsdom 31 release without changing the app or test coverage.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Only the web dev dependency and generated workspace lock change in source; both parser edges resolve to a compatible parse5 version.
- [ ] #2 A frozen install on supported Node runs all web and Morse tests successfully, including the jsdom environment that failed to start on #1090.
- [ ] #3 Canonical typecheck, tests, web build and URL/CSP audit pass after the validated replacement merges; #1090 is explicitly superseded, not merged broken.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Upgrade jsdom to 31.2.0 with pnpm in the web workspace and verify the two parse5 edges.
2. Install frozen and validate affected tests and lockfile scope; keep app, test and CI source unchanged.
3. Deliver the replacement through the normal PR gates, verify canonical checks, then close the superseded failed PR.
<!-- SECTION:PLAN:END -->
