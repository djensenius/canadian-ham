---
id: TASK-96.10.1
title: Clarify four independent B-005 explanation rationales
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-13T14:55:30Z'
updated_date: '2026-12-13T15:10:17Z'
labels:
  - content
milestone: m-2
dependencies: []
parent_task_id: TASK-96.10
priority: medium
type: bug
ordinal: 209000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Read-only TASK-96.10 discovery identified four narrow English explanation issues in B-005-011-010, B-005-011-003, B-005-001-011 and B-005-009-006. Correct those self-contained material/transformer/unit/capacitance rationales without touching hints or lesson links. This child uses only current main content: PR1286 does not modify content/explanations/b-005, and no pending M5 wording or anchors are needed. Parent TASK-96.10 retains its M5 dependency for the complete explanation/hint/anchor review; this child does not claim that whole review done.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Verify and correct only the four identified English rationale passages using the official question/options as unchanged context: aluminum magnetism, transformer current/power, millihenry scale and capacitance as charge per volt.
- [x] #2 Official quoted question/answer text, sourceIndex pairing, body.fr null state, IDs, metadata, hints, lesson links/anchors, generated banks and source artifacts remain byte-for-byte unchanged outside those original rationale passages.
- [x] #3 Content schemas, explanation/verbatim-option checks, import check, relevant tests and link checks pass, with independent review of electrical/mathematical accuracy and no unsupported factual or scope claim.
- [ ] #4 Normal CI/Copilot and any affected-platform merge-batch requirements remain; manual testing does not block this independent engineering fix, and parent M5/full-review completion is not falsely claimed.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Verify each of the four passages against content/generated/basic-2025-07-15/questions.json (question, options, sourceIndex) and recompute arithmetic with units.
2. Targeted string replacement of only the identified sentence in body.en of b-005-011-010 (aluminum is not ferromagnetic), b-005-011-003 sourceIndex 2 (current steps up in the right direction but five times too much; 300 W vs 60 W input), b-005-001-011 sourceIndex 1 (ten times too large; divides by 100 instead of 1 000) and b-005-009-006 why-correct (dimensions set charge stored per volt). No JSON reformat, no hint/lesson/link/metadata changes.
3. Verify against base 03557dc9 with a node script: all JSON fields except body.en identical, body.fr null, quoted option strings byte-identical, only the targeted sentence differs.
4. Run check:explanations, check:schemas, import:check, check:links, check:hints, typecheck, pnpm test, build:web/URL audit as appropriate. No Apple builds/tests (data-only; affected-platform merge batch remains).
5. Record notes, check only proven ACs; leave task In Progress pending independent review/CI; parent TASK-96.10 untouched.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Content commit d8b4614fdd6106d6cc325798a2cbd68710932e88 changes one sentence in body.en of each of four files; official options re-read from content/generated/basic-2025-07-15/questions.json.
- B-005-011-010 sourceIndex 2 "aluminum": 'not the usual ferromagnetic material used to hold' -> 'Aluminum is not ferromagnetic, so it cannot hold a permanent magnetic field.'
- B-005-011-003 sourceIndex 2 "25 amperes": 'multiplies in the wrong direction too far' -> current step-up is the right direction but five times too much; 25 A x 12 V = 300 W = 5 x the 60 W primary (120 V x 0.5 A).
- B-005-001-011 sourceIndex 1 "100 millihenries": 'wrong scale' -> ten times too large; 10 000 uH / 100 = 100 mH instead of / 1 000 = 10 mH.
- B-005-009-006 why-correct: 'how much electric field can be stored' -> 'how much charge the capacitor stores for each volt applied' (C = Q / E; consistent with existing sourceIndex 3 note).
Verbatim protection: node script vs base 03557dc9 confirmed raw file = base with only the targeted sentence replaced, all non-body.en JSON fields identical, body.fr null, quoted sourceIndex strings identical to base and to questions.json answer text. Hints, lessons, links, generated banks and sources untouched.
Checks (pnpm install --frozen-lockfile --offline, no lockfile change): check:explanations 984/984, check:schemas 61 pass, import:check, check:links, check:hints 984, check:quizzes, lesson coverage, pnpm typecheck, pnpm test (all suites pass), pnpm build:web + audit:urls pass. No Apple builds/tests run (data-only; compiled-asset validation joins the affected-platform merge batch). Pending: independent electrical/math review, CI/Copilot, merge batch. Parent TASK-96.10 not touched; its M5-dependent full review remains open.

Independent accuracy/verbatim review APPROVE on7ecdde340ee81ef49838d0a5af1a1d5039e91d3b, complete1-page12159-codepoint diff and official question context read. All four rationale fixes verified; generated/official text/metadata/indices/frnull/hints/anchors unchanged. Optional aluminum wording note is accepted as Basic-context phrasing consistent with the lesson; no false statement intended about being within an external field. AC3 now supported by actual validators plus independent electrical/mathematical review. AC4 remains pending CI/Copilot and shared approved merge batch with About and the three B001 hint fixes; parent full review and M5 dependency stay open, manual QA is not a prerequisite.
<!-- SECTION:NOTES:END -->
