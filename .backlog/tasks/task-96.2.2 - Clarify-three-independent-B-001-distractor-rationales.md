---
id: TASK-96.2.2
title: Clarify three independent B-001 distractor rationales
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-13T22:51:53Z'
updated_date: '2026-12-13T22:53:45Z'
labels:
  - content
milestone: m-2
dependencies: []
parent_task_id: TASK-96.2
priority: medium
type: bug
ordinal: 210000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Read-only full B-001 distractor review identified three narrow misleading rationale passages: B-001-022-005 sourceIndex2 can imply interpreter accompaniment is an allowed accommodation; B-001-013-006 sourceIndex1 can imply a shorter-than-maximum identification interval violates the rule; B-001-007-007 sourceIndex2 calls a prohibition too broad instead of too restrictive. Correct only these original rationale sentences using existing official question context and current-main explanation facts. No pending M1 heading/anchor or new primary-source factual scope is needed. Parent TASK96.2 retains M1/full-review dependency and is not declared complete.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Verify and minimally correct only the three named original English distractor sentences, preserving the supported oral-exam condition, shorter allowed maximum interval distinction, and allowance of non-secret procedural signals.
- [ ] #2 Official quoted option/question text, indices, IDs, body.fr=null, metadata/citations, hints, lesson links/anchors, generated/source banks remain unchanged; no new numerical or legal authority claim is introduced.
- [ ] #3 Explanation/verbatim-option/schema/import/link and relevant Node/web checks pass, with independent rationale/accuracy review and no parent M1/full-review completion claim.
- [ ] #4 Normal CI/Copilot/affected-platform merge-batch requirements remain, manual QA is nonblocking, and no automated test/audit/helper is weakened or bypassed.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Verify the three named distractor sentences against the official question/options and the merged L-001-01/02/03 lesson facts. 2. Replace only the note body after each quoted option: 022-005 si2 (oral exam after written failure is a supported accommodation, true statement, no interpreter framing), 013-006 si1 (shorter than maximum, allowed, not longest), 007-007 si2 (blanket ban too restrictive; quoted monitoring reason untouched). 3. Run an out-of-checkout raw-text/metadata/verbatim-quote protection script. 4. Run explanations, hints, links, schemas, import:check, typecheck, pnpm test, build:web and URL/CSP checks once. 5. Check proven AC1/AC2 only; leave AC3/AC4 for independent review and merge batch.
<!-- SECTION:PLAN:END -->
