---
id: TASK-96.17
title: Original reference sheet clarity
status: In Progress
assignee:
  - '@codex'
created_date: '2026-12-08T02:41:03Z'
updated_date: '2026-12-08T05:22:20Z'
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

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Code commit 0307cf60b2da380e27c2dacab6f7eed726335b69 edits only content/reference-sheet/basic.md: notes that define E, I, R, P, λ and f with their units; where Ohm's law and power apply (DC or purely resistive AC); the parallel reciprocal step and the two-resistor-only limit; dB is a power ratio (10 dB exact, 3 dB approximate, voltage doubling is about +6 dB); 300 / f rounding; 143 / f is the total dipole first cut, not each leg; M/m case and the micro-to-pico gap (nano skipped); resistor reading direction, nominal value versus tolerance, worked 27 kilohm example. Added closed-book note from RIC-1 s7.2 (checked 2026-12-08). Title, disclaimer, all 7 headings (anchors) and the 34 checked formula substrings are unchanged; the official sheet was not touched. Examples were checked against the Basic bank text so they do not repeat it. Checks: import:check (34 entries), check:hints (984 files), check:links, reference-sheet tests 6/6, typecheck, check:schemas 61/61, pnpm test exit 0. No Apple lanes.
<!-- SECTION:NOTES:END -->
