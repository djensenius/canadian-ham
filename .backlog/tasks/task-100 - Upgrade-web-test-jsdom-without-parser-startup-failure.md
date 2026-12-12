---
id: TASK-100
title: Upgrade web test jsdom without parser startup failure
status: Done
assignee:
  - '@copilot-worker'
created_date: '2026-12-12T13:34:07Z'
updated_date: '2026-12-12T13:42:54Z'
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
- [x] #1 Only the web dev dependency, generated lock and necessary synthetic pointer fixture change; both parser edges resolve to a compatible parse5 version and app behavior is unchanged.
- [x] #2 A frozen install on supported Node runs all web and Morse tests successfully, including the jsdom environment that failed to start on #1090 and the existing coverage of paddle repeat timing.
- [x] #3 Canonical typecheck, tests, web build and URL/CSP audit pass after the validated replacement merges; #1090 is explicitly superseded, not merged broken.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Upgrade jsdom to 31.2.0 with pnpm in the web workspace and verify the two parse5 edges.
2. Install frozen and validate affected tests and lockfile scope; keep app, test and CI source unchanged.
3. Deliver the replacement through the normal PR gates, verify canonical checks, then close the superseded failed PR.

4. Use jsdom-compatible single mouse pointer in the existing sequential paddle repeat fixture after parser startup succeeds. Preserve gestures, fake timing and assertions; rerun the affected tests with the fixture change.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
First 31.2.0 run: frozen install passed, both parser edges resolved to the same parse5 8.1.1 install, and web test startup succeeded; Morse 23/23, web 305 passed, 1 failed. The remaining failure is a synthetic dash pointer ID 2 which jsdom 31.2.0 rejects (`NotFoundError`). It supports mouse pointer ID 1 only; dot and dash gestures are sequential, not a simultaneous multi-pointer test. Preserve the failed result and all existing timing assertions, and use one valid mouse pointer ID for both gestures in that single test, not a global shim or application catch.

Implementation commit 16bf03963b8ce937a4560d8a95656ddaf273f94b uses one realistic mouse pointer for the sequential dot and dash gestures; all delays and assertions are intact. Frozen install and policy passed on Node 26.15.0 / pnpm 12.8.2, both parse5 edges resolve to 8.1.1, web 306/306 after the fixture change, Morse engine 23/23, and web typecheck passed. Test guard self-test and diff passed. No app, content or Apple changes. The separate main-push review-later failure on jsdom 30 is tracked in TASK-101.

Internal approval and Copilot approval recommendation on 55661eea7c5dae8db76999574469aeac350d7fd5; CI 48980730597 and Test guard 48980730670 passed on that exact head. #1439 merged at 6a1dc50cc8345f64dc5ec4fc1d094ce65f962e3c. Canonical frozen install, pnpm typecheck, pnpm test (including 306 web and 23 Morse), pnpm build:web, and pnpm --filter @canadian-ham/web audit:urls passed. Main push CI 48980970270 passed all three jobs. #1090 was closed as superseded and was not merged. No Apple app suites: the change was web development only.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Shipped web-test jsdom 31.2.0 through #1439 with both parser edges on parse5 8.1.1 and a compatible single mouse fixture for sequential paddle presses. All local, PR, and post-merge checks passed; #1090 closed as superseded. No production behavior or test coverage changed.
<!-- SECTION:FINAL_SUMMARY:END -->
