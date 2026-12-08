---
id: TASK-96.8
title: 'Explanation and hint clarity: B-004'
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:31Z'
updated_date: '2026-12-08T21:57:22Z'
labels:
  - content
dependencies:
  - TASK-96.7
parent_task_id: TASK-96
ordinal: 187000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review the original explanations (content/explanations/b-004) and hints (content/hints/b-004) for B-004 for clarity. This depends on the M4 circuit components lesson task because lesson anchors and wording may change. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every explanation in content/explanations/b-004 is reviewed and clarified where needed without changing quoted official answer text
- [ ] #2 Every hint in content/hints/b-004 is reviewed; EN and FR stay equivalent, follow docs/french-style.md and never identify or eliminate answer options
- [ ] #3 Explanation and hint lesson links match the current lesson anchors
- [ ] #4 pnpm check:hints, pnpm check:schemas, pnpm check:links and pnpm test pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read teaching, review, hint and French guides; inspect all 63 B-004 explanations and 63 bilingual hints against official EN/FR questions/choices and current M4 lessons (001-002 L-004-01, 003-005 L-004-02, 006 L-004-03). 2. Clarify explanations and distractor notes where needed, preserving quoted official text, sourceIndex format, citations and parser delimiters; keep English-only fallback. 3. Fix hint leakage, EN/FR equivalence, French typography and lesson-link relevance; verify scout flags (006-005/010, 003-004, 005-003). 4. Run focused B-004 explanation/hint checks and required pnpm checks (no Apple/xbuild/swift test while coordinator suite runs); record per-subsection review in notes.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Owner decision: B-001 and B-003 to B-008 explanations remain English-only with the existing fallback for now; do not translate explanation bodies. Hints must stay equivalent in EN and FR. Scout: 63 explanations, 63 hints (59 single-level, 4 two-level); semantic leakage is not fully covered by automated checks.

Content commit e36b4513a1515c44c7600a35a86d31d7ee31d5d3 (27 explanation files, 20 hint files under content/{explanations,hints}/b-004; no official text, sourceIndex format, citations or delimiters changed).
Per-subsection review:
- B-004-001 (L-004-01): sharpened distractor teaching (multiplier vs amplifier, positive vs negative feedback, oscillation, phase); 001-010 hint now names the linearity paragraph instead of a positional pointer; 001-011 FR aligned to EN.
- B-004-002 (L-004-01): spike suppressor placement, Zener limits, rectifier pulses, fluorescent lamp, close coupling/enhancement terms clarified; hints 002-002, 002-010 (inaccurate 'opening paragraph' pointer) rewritten neutrally; 002-007 FR aligned.
- B-004-003 (L-004-02): FET/triac/varicap/varistor and electrode-count naming clarified; hints 003-001, 003-002 (indirectly named the answer), 003-006, 003-009 neutralised. Scout flag 003-004 verified: pointer matches its link section, no change. Note: official FR choices idx2/idx3 in B-004-003-009 differ in order from EN in the bank; left untouched.
- B-004-004 (L-004-02): FET channel/material, transistor terminal sets, gate impedance, JFET pinch-off clarified; 004-011 hint referred to a nonexistent sentence, rewritten.
- B-004-005 (L-004-02): scout flag 005-003 confirmed: idx2 note implied neither device dissipates heat; fixed (tube heater dissipates heat even at cut-off) and correct-answer teaching improved; hint now points to 'three-active-devices-at-a-glance' (old hint pointed at intro while linking triode section). 005-004 hint referred to nonexistent paragraph; 005-009 explanation electrode counts made precise.
- B-004-006 (L-004-03): scout flags 006-005/010 confirmed: H1 stated band roles, which answer 006-001/006-002 across questions; H1/H2 rewritten as neutral convert-and-compare method. 006-001/002/003 referenceSheetSection set to null because the study-aid colour-code note directly states band order (README leak rule). FR no-break spaces added in 006-004/005/010/011. 006-002/006-006 explanation tweaks.
Checks (all pass): check-explanations B-004 63/63, 189 notes; check-hints B-004 --require-complete 63 files; pnpm typecheck exit 0; pnpm test exit 0 (251/23/127/306 pass, 0 fail); pnpm check:schemas 61 pass; pnpm check:hints 984 files; check:hints:self-test passed; check:links verified; pnpm import:check verified incl. check-reference-sheet 34 entries; lesson-originality:all 0 issues; coverage 100/100; check:explanations 984/984, 2952 notes. FR typography scan: 0 missing NBSP before ':'/'%'.
Not run: Apple tests/xbuild/macOS swift test (coordinator's iOS suite active; coordinator to arrange swift test).
Follow-up (out of scope): the study-aid resistor colour-code section in content/reference-sheet/basic.md is not on the official ISED sheet and contains the band-order sentence; owner may want to review its pointer use.
<!-- SECTION:NOTES:END -->
