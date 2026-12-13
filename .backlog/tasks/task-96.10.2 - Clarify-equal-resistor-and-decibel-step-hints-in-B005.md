---
id: TASK-96.10.2
title: Clarify equal-resistor and decibel-step hints in B005
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-13T22:58:12Z'
updated_date: '2026-12-13T23:01:11Z'
labels:
  - content
  - hints
milestone: m-2
dependencies: []
parent_task_id: TASK-96.10
priority: medium
type: bug
ordinal: 210000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
TASK96.10 discovery found four current-main hint precision issues: B005006007 implies summed series ratings for arbitrary parts rather than equal resistors, and B005008003/009/010 use non-equivalent basic steps versus petits pas in EN/FR. Correct only these four existing hint passages with neutral method-level guidance and unchanged lesson links. No pending M5 wording or new anchors are needed; parent96.10 keeps its M5/full-review dependency and held four-explanation PR1472 remains separate.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Verify the equal-resistor/series-rating context and minimally qualify the B005006007 EN/FR hint so the rule is not generalized to unequal resistor ratings or values.
- [ ] #2 The three dB-step hints use equivalent precise doubling/halving terminology in EN/FR, remain method-level guidance, and do not name or eliminate options or reveal the keyed answer.
- [ ] #3 Official text/indices/banks, IDs/metadata, hint ladder counts, single-level reasons and all lesson links/anchors stay unchanged; no parent M5/full-review completion claim.
- [ ] #4 Hints/explanation/schema/import/link/relevant Node checks and Darwin content-swift tests pass with independent EN/FR/math review; normal CI/Copilot/affected-platform batch remains and no manualQA prerequisite or audit/test weakening is introduced.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Verify the four current hint files, official question/options and L-005-03/L-005-04 lesson context (equal-resistor rating rule; dB shortcut table).
2. B-005-006-007 level 2 EN/FR: keep series resistances additive but restrict summed wattage ratings to equal parts.
3. B-005-008-003/009/010 levels 1-2 EN/FR: replace basic/petits pas wording with equivalent steps-that-double/halve-power terminology; drop stated step counts so the learner must recall dB per doubling/halving (no 3 dB statement, which would answer B-005-008-001/002/007).
4. Self-test all 4 options per item; confirm only hint text fields changed (IDs, status, lessonLink, referenceSheetSection, singleLevelReason/ladder counts unchanged).
5. Run check:hints (+self-test), explanations, schemas, import:check, links, lesson coverage, typecheck, pnpm test, build:web + URL/CSP audit as applicable, and Darwin content-swift swift test.
<!-- SECTION:PLAN:END -->
