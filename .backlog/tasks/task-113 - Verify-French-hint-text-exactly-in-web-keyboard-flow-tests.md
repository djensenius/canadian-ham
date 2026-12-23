---
id: TASK-113
title: Verify French hint text exactly in web keyboard-flow tests
status: Done
assignee:
  - '@worker'
created_date: '2026-12-23T12:23:37Z'
updated_date: '2026-12-23T12:30:52Z'
field_updated_at:
  status: '2026-12-23T12:30:52.609Z'
  content: '2026-12-23T12:30:52.609Z'
labels: []
dependencies: []
priority: high
type: bug
ordinal: 216000
workflow_history:
  - at: '2026-12-23T12:23:38Z'
    status: In Progress
  - at: '2026-12-23T12:30:52Z'
    from: In Progress
    status: Done
    checked: {ac: [1, 2]}
---

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Web keyboard-flow tests locate the actual visible hint and verify its exact text including French nonbreaking spaces, preserving all existing interaction and axe assertions.
- [x] #2 Targeted web tests pass; no Apple products, tests, official text or hint changes.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Verify the post-merge French dark-flow failure from the local log, correct the hint text matcher without loosening it, and run the four localized flow cases.
<!-- SECTION:PLAN:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
The French lesson-hint keyboard-flow test now selects an NBSP case deterministically and verifies both rendered hints exactly. No product code or hint content changed, and no keyboard, persistence or axe assertions were removed. Four targeted cases passed; all 321 web tests and typecheck passed. Independent source review approved 9ea7a812.
<!-- SECTION:FINAL_SUMMARY:END -->
