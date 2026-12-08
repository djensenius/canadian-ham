---
id: TASK-96.17
title: Original reference sheet clarity
status: In Progress
assignee:
  - '@codex'
created_date: '2026-12-08T02:41:03Z'
updated_date: '2026-12-08T05:19:56Z'
labels:
  - content
dependencies: []
parent_task_id: TASK-96
ordinal: 196000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review the original study-aid reference sheet content/reference-sheet/basic.md for clarity, flow and gaps. The official ISED reference sheet (content/reference/official-basic-exam) is out of scope.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 content/reference-sheet/basic.md is reviewed; formulas, units and notes are clear, accurate and follow docs/teaching-guide.md notation
- [ ] #2 Any reference-sheet section anchors used by hints or apps still resolve
- [ ] #3 pnpm import:check, pnpm check:hints, pnpm check:links and pnpm test pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Review content/reference-sheet/basic.md against docs/teaching-guide.md, the matching lessons and sources (RIC-1 s7.2, SI, IEC 60062 colour code).
2. Keep title, disclaimer, all seven headings (anchors) and checker formula substrings verbatim; edit only notes/labels for clarity: define symbols and units, state applicability limits, reciprocal inversion, dB power-vs-voltage, 143/f is total first cut, prefix case and micro-to-pico gap, colour reading direction and nominal vs tolerance.
3. No checker/test changes unless a check requires it; official sheet untouched.
4. Run pnpm import:check, check:hints, check:links, test, typecheck, check:schemas and the reference-sheet unit tests; no Apple simulator lanes.
<!-- SECTION:PLAN:END -->
