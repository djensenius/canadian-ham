---
id: TASK-96.6
title: 'Explanation and hint clarity: B-003'
status: Done
assignee:
  - '@copilot'
created_date: '2026-12-08T02:40:26Z'
updated_date: '2026-12-09T15:30:11Z'
labels:
  - content
dependencies:
  - TASK-96.5
parent_task_id: TASK-96
ordinal: 185000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review the original explanations (content/explanations/b-003) and hints (content/hints/b-003) for B-003 for clarity. This depends on the M3 station practice and safety lesson task because lesson anchors and wording may change. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Every explanation in content/explanations/b-003 is reviewed and clarified where needed without changing quoted official answer text
- [x] #2 Every hint in content/hints/b-003 is reviewed; EN and FR stay equivalent, follow docs/french-style.md and never identify or eliminate answer options
- [x] #3 Explanation and hint lesson links match the current lesson anchors
- [x] #4 pnpm check:hints, pnpm check:schemas, pnpm check:links and pnpm test pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Review every B-003 explanation and bilingual hint against questions, current lesson anchors, and content guidance; preserve official text. 2. Correct clarity, accuracy, equivalence and leakage issues without translating explanations. 3. Verify links, focused content checks, required suites and diff; record evidence and remaining mapping risk.

Review follow-up: compare official EN/FR source-position choices and platform renderers; explain both counterparts in each affected note, preserve quoted choices, and run focused validation.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Partial review only: inspected explanation and bilingual hints with official questions for B-003-009-002, B-003-009-003, B-003-017-009 and B-003-021-008. The wire calculation counts both leads and tests the thinnest acceptable gauge, consistent with L-003-07. Replaced the second 021-008 hint with a one-level topic pointer: the prior spreading-area cue risked identifying the relationship and described a larger sphere even when distance changes in the other direction. Official data and English explanation quotations remain untouched. English distractor sourceIndex labels for the two 009 items refer to English order; French distractor order differs. TASK-96.20 is pending to fix mapping; this branch does not fix that risk.

Checks: pnpm check:hints: 984 hint files checked, completeness requirement disabled; pnpm check:schemas: 2,071 validation targets, 61 tests passed; pnpm check:links: Markdown relative links verified; pnpm test: content-tools 251, Morse 23, calculator 127, web 306 tests passed plus gate self-tests; check:explanations: 984 files and references, 2,952 per-choice notes verified; pnpm typecheck passed; pnpm import:check verified both banks and 34 reference entries; Swift content package: 27 tests, 0 failures; git diff --check passed. No Apple app suites: content-only change.

Blocked/incomplete: the remaining 195 B-003 explanation and bilingual hint pairs have not been individually reviewed in this session, and semantic lesson-link suitability has not been established for all entries. Criteria 1–3 remain unchecked; do not mark Done until the full review is completed and evidenced.

Continuation batch: reviewed all 100 pairs in B-003-001 through B-003-012 against both language questions/options, explanation text, hint text and cited lesson topics. Findings to address: 011-003 hint suggests the variable-frequency advantage; 011-004/005 envelope hints echo the decisive modulation distinction; 002-006 explanation should explain harmonic generation as well as selection. French CW distractor 004-005-001 says key clicks where English says chirps; official wording remains unchanged. 009-002/003 remain subject to the known source-index mapping risk.

Continuation batch: reviewed all 55 pairs in B-003-013 through B-003-017 and all 44 pairs in B-003-018 through B-003-021, completing 199/199 pairs across subsections 001–021. Cross-checked teaching topics and anchors in M3 lessons, including FM phase and bandwidth, packet/RTTY, DC wiring and stored-charge safety. Replaced packet-relay and weak-signal hint cues and two battery-connection ladders that could identify or eliminate choices; corrected sound-card topic pointer and French punctuation. Clarified harmonic generation, ordinary FM-voice bandwidth limits, interlock stored charge, capacitor discharge verification, and residual antenna hazards.

French distractor order for 009-002 and 009-003 still differs from English; the English fallback now warns that displayed distractor labels may not match. This does not fix per-choice label mapping, which remains TASK-96.20. The official French distractor 004-005-001 also says key clicks where English says chirps; official text remains unchanged. This supersedes the earlier incomplete-review note.

Final evidence: pnpm check:hints checked 984 files (completeness requirement disabled); pnpm check:schemas validated 2,071 targets and passed 61 tests; pnpm check:links verified Markdown relative links; check:explanations verified 984 files, 984 references and 2,952 per-choice notes; pnpm test passed content-tools 251, Morse 23, calculator 127 and web 306 tests plus gate self-tests; Swift content package executed 27 tests with 0 failures including bundled hint-anchor resolution; pnpm typecheck passed; pnpm import:check verified both banks and 34 reference entries. After a final safety-wording clarification, explanation/schema checks were repeated successfully. Quoted choice headers and null French bodies matched baseline for all seven changed explanations; French punctuation scan found zero violations; git diff --check passed. No Apple app suites: content-only changes.

Review follow-up: reviewer identified that the general warning does not prevent mismatched French note labels. Preparing position-qualified notes; TASK-96.20 remains the underlying mapping fix.

Review fix: confirmed official and generated EN/FR source-position pairs; each affected 009-002 (1–3) and 009-003 (1–2) note now explains both choices. Removed the general warning. Web actual parser and server-rendered French panels verified shuffled D/A/C labels and all five dual notes. Source inspection: iOS/macOS label Swift-parsed notes by permutation; watchOS orders by source index but uses English choice text for fallback; tvOS/visionOS platform sources have no explanation renderer. No Apple UI was run for this content-only fix. Underlying association remains TASK-96.20. Checks: check:explanations verified 984 files/references and 2,952 notes; schemas validated 2,071 targets, 61 passed; web test command ran all 306 tests, passed (jsdom canvas warnings); targeted Swift content parser test passed 1, 0 failures after selecting Xcode developer directory. First Swift invocation failed to resolve XCTest under CommandLineTools; the corrected developer directory resolved the environment error. git diff --check passed.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Reviewed all 199 B-003 explanation and bilingual hint pairs. Clarified safety, teaching, hints and five bilingual source-position notes while preserving official wording. Content checks and relevant tests passed; the underlying French answer association remains TASK-96.20.
<!-- SECTION:FINAL_SUMMARY:END -->
