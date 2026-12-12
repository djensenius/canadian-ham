---
id: TASK-65.1
title: Investigate long lesson rendering and figure audit timeouts
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-12T14:20:29Z'
updated_date: '2026-12-12T14:20:33Z'
labels:
  - apple
  - accessibility
dependencies: []
references:
  - docs/testing/task-65-flakes.md
  - https://github.com/djensenius/canadian-ham/issues/1257
  - https://github.com/djensenius/canadian-ham/pull/1282
  - https://github.com/djensenius/canadian-ham/pull/1286
parent_task_id: TASK-65
priority: high
type: bug
ordinal: 203000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner selected option 2: investigate long-lesson rendering before considering a Code=-56 audit retry. Existing M1 and M5 figure audits timed out once then passed in isolation; prior whole-application accessibility counts were 331 and 286 descendants with no duplicated figure controls. Eager lesson rendering is a hypothesis, not a proven cause. Preserve all original failures and do not weaken or retry audits.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Characterize current rendering and accessibility/navigation behavior using bounded, reproducible measurements on representative long lessons, distinguishing observed cost from an unproven timeout cause.
- [ ] #2 Evaluate any proposed lazy-rendering approach against VoiceOver accessibility, offscreen navigation and anchors, figure text equivalents and state preservation; do not make a change without focused evidence that these behaviors are preserved.
- [ ] #3 Record actual checks, findings, failed attempts, limitations, and a defensible decision on the next step; retain all existing audits, assertions and exception rules unchanged.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Map existing rendering, state, anchors and accessibility before choosing an experiment. 2. Compare representative lesson behavior and bounded structural measurements, including a candidate lazy container only if safely testable without weakening existing audits. 3. Record per-test evidence, limitations and a recommendation, preserving the original timeout failures.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Owner selected option 2 on 2026-12-12: investigate long-lesson rendering first. No Code=-56 retries, weakened accessibility audits, skips or new exceptions are authorized.
<!-- SECTION:NOTES:END -->
