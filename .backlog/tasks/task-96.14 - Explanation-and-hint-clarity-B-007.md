---
id: TASK-96.14
title: 'Explanation and hint clarity: B-007'
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:45Z'
updated_date: '2026-12-08T21:28:53Z'
labels:
  - content
dependencies:
  - TASK-96.13
parent_task_id: TASK-96
ordinal: 193000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review the original explanations (content/explanations/b-007) and hints (content/hints/b-007) for B-007 for clarity. This depends on the M7 propagation lesson task because lesson anchors and wording may change. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every explanation in content/explanations/b-007 is reviewed and clarified where needed without changing quoted official answer text
- [ ] #2 Every hint in content/hints/b-007 is reviewed; EN and FR stay equivalent, follow docs/french-style.md and never identify or eliminate answer options
- [ ] #3 Explanation and hint lesson links match the current lesson anchors
- [ ] #4 pnpm check:hints, pnpm check:schemas, pnpm check:links and pnpm test pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read teaching, review, French and hint guides; inspect all 87 B-007 explanations and 87 bilingual hints against official EN/FR questions and choices and the updated L-007-01 (001-003), L-007-02 (004-006) and L-007-03 (007-008) lessons. 2. Clarify original explanation prose (correct-answer reasoning and technically accurate distractor notes) without changing quoted official text, sourceIndex format, citations or parser delimiters; keep English-only fallback. 3. Fix hint leakage (including both levels of B-007-006-005), EN/FR equivalence, French typography and lesson-link relevance; use neutral single-level pointers with singleLevelReason where a progressive hint would leak. 4. Run focused B-007 explanation/hint checks plus pnpm typecheck, test, check:schemas, check:hints (+self-test), check:links, import:check and lesson originality; no Apple lanes (coordinator's iOS merge-batch suite active).
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Owner decision (via coordinator, 2026-12-08): B-001 and B-003 to B-008 explanations remain English-only with the existing fallback for now (fr:null; no translation or parser change). Hints must stay equivalent in EN and FR.

Content commit 2b5d95b284b862929d791e0e748515fe6b2c83ba (50 files: 28 explanations, 22 hints).
Per subsection:
- 001: 001-007 adds the D-region daytime absorption reason and ground-wave reach; 001-002 hyphen fix; 001-005 hint now points to other names for the radio paths.
- 002: distractor notes for 002-008/009 now place absorption in D (F2 height sets hop length); hints 002-001/002/004/005/006/007/008/009/010 reworded as neutral topic pointers.
- 003: 003-009 idx1 fixed (selective fading is multipath, not a receiver effect) plus a cause-recall singleLevelReason; 003-001 hint no longer points to the wrong location; 003-005 formatting.
- 004: 004-007/010/011 rewritten (phase distortion explained); hints 004-005/006/007 reworded.
- 005: 005-002/006/008/010 notes clarified; hints 005-001/002/009 neutral. Reverted the 005-004 hint edit because check-hints flagged copying "solar flux index".
- 006: 006-004 rewritten to match L-007-02 slant-path teaching (oblique incidence needs less bending, so MUF is above the critical frequency; absorption limits the low end); 006-003/007/009 notes clarified. 006-005 is now one level with a singleLevelReason and referenceSheetSection null because the old Level 2 (same path and band evidence, with the 28 MHz band conversion) identified option 0.
- 007: 007-002/005/006/008/010/011 rewritten per updated L-007-03; hint 007-011 no longer copies the answer word; hint 007-010 reworded.
- 008: 008-004/005/006/008 notes clarified; 008-006 hint uses zone de silence / skip zone.
All lesson links were checked against L-007-01/02/03 anchors.
Checks (post-edit): check-explanations --category B-007 87/87 and 261 notes; check-hints --category B-007 --require-complete 87 files OK; pnpm typecheck exit 0; pnpm check:schemas 61/61 pass; pnpm check:hints 984 files OK; check:hints:self-test passed; check:links verified; pnpm import:check exit 0; lesson originality 0 issues; coverage 100/100; all explanations 984/984 and 2952 notes; pnpm test exit 0 (251, 23, 127, 306 pass).
Not run: Apple, xbuild and swift test, per the coordinator; swift test to follow.
<!-- SECTION:NOTES:END -->
