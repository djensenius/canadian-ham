---
id: TASK-99
title: Run required Swift CI on every pull request
status: Done
assignee:
  - '@copilot-worker'
created_date: '2026-12-12T13:22:17Z'
updated_date: '2026-12-12T13:28:26Z'
labels:
  - ci
dependencies: []
references:
  - https://github.com/djensenius/canadian-ham/pull/1094
  - https://github.com/djensenius/canadian-ham/pull/1292
priority: high
type: bug
ordinal: 201000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Main requires Swift package tests to succeed. CI currently skips that job on npm-only and Backlog-only changes, so otherwise mergeable work cannot satisfy the gate. Run the existing four real tests on every PR after successful change classification, without weakening the check, changing branch protection, or affecting the separate Node/content fast path.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Every PR with successful change classification schedules the existing Swift package tests, regardless of paths; a failed classification still blocks downstream testing.
- [x] #2 The current four Swift test commands, job/check name, PR and push triggers, and Node/content Backlog-only fast path are preserved; README describes the new check.
- [x] #3 Workflow lint and Test guard pass, and the prerequisite PR runs and passes each of the four real Swift test steps on its exact head.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Make Swift package tests depend on classification success, not on changed paths; remove the obsolete path output.
2. Clarify the existing CI quickstart wording and validate the actual classifier, job, and lint. Preserve the required check and its real test commands.
3. Deliver the small prerequisite and rerun the affected PRs on the fixed workflow.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Source eb98bbea0b7d2b72e08727dd79fbe369b44f131c removes only the obsolete Swift path predicate/output and updates the README so every successful classification runs the four existing Linux Swift tests. Local actionlint 1.7.12, diff check and base Test guard self-test/candidate check passed. The actual classifier passed 8 cases: Backlog-only, Backlog-only newline name, npm-only, Apple, empty diff, push, bad base and bad head. Invalid refs exited 128 with no outputs; Node/content outputs remained correct and the four Swift commands are unchanged. Remote test steps and exact-head reviews pending. No Apple suites for this workflow-only change.

Merged #1437 at 944508778b060abb27892bbf07bb27e887499ddf after exact-head internal and Copilot review, full CI 48979477875 and Test guard 48979477926. All four real Swift test steps passed. Canonical post-merge pnpm typecheck, pnpm test, actionlint, and Test guard self-test passed. Required-check and release settings unchanged.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
The required Swift package test job now runs all four existing suites on every PR and main push after successful classification. Node/content retains its task-only fast path. #1437 merged after exact-head checks and review; post-merge checks passed.
<!-- SECTION:FINAL_SUMMARY:END -->
