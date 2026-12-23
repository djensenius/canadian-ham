---
id: TASK-113
title: Verify French hint text exactly in web keyboard-flow tests
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-23T12:23:37Z'
labels: []
dependencies: []
priority: high
type: bug
ordinal: 216000
workflow_history:
  - at: '2026-12-23T12:23:38Z'
    status: In Progress
---

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Web keyboard-flow tests locate the actual visible hint and verify its exact text including French nonbreaking spaces, preserving all existing interaction and axe assertions.
- [ ] #2 Targeted web tests pass; no Apple products, tests, official text or hint changes.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Verify the post-merge French dark-flow failure from the local log, correct the hint text matcher without loosening it, and run the four localized flow cases.
<!-- SECTION:PLAN:END -->
