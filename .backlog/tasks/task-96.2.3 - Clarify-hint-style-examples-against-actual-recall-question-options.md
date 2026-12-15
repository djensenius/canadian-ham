---
id: TASK-96.2.3
title: Clarify hint-style examples against actual recall-question options
status: To Do
assignee: []
created_date: '2026-12-15T00:12:30Z'
labels: []
milestone: m-2
dependencies: []
parent_task_id: TASK-96.2
priority: medium
type: chore
ordinal: 214000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Independent TASK-96.2 review N1 identified an ambiguity: content/hints/README.md names the Act/regulation/department distinction as a useful Hint2, while applying that distinction to actual B-001-001-001/002 options reveals or eliminates answers. TASK-96.2 correctly uses the existing one-level allowance for these recall items and records the reversal of TASK-50.2 pilot wording. Clarify the example without rewriting the owner ruling or changing JSON/content/app behavior.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 README states examples remain subject to actual four-option EN/FR no-answer/no-elimination self-test; legal-document distinction is not a blanket endorsement for B-001-001-001/002.
- [ ] #2 Preserve A+C default where a real method helps, one-level-specific-reason allowance where useful Hint2 leaks, accurate Act authority relationships, and existing owner policy history. No official text, hints, lessons, checker, tests or app changes.
- [ ] #3 Documentation diff and link checks pass; independent review and current CI/Copilot before merge, no Apple builds or tests for this docs-only task.
<!-- AC:END -->
