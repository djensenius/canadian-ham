---
id: TASK-96.12
title: 'Explanation and hint clarity: B-006'
status: Done
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:40Z'
updated_date: '2026-12-09T14:51:51Z'
labels:
  - content
dependencies:
  - TASK-96.11
parent_task_id: TASK-96
ordinal: 191000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review the original explanations (content/explanations/b-006) and hints (content/hints/b-006) for B-006 for clarity. This depends on the M6 feedlines and antennas lesson task because lesson anchors and wording may change. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Every explanation in content/explanations/b-006 is reviewed and clarified where needed without changing quoted official answer text
- [x] #2 Every hint in content/hints/b-006 is reviewed; EN and FR stay equivalent, follow docs/french-style.md and never identify or eliminate answer options
- [x] #3 Explanation and hint lesson links match the current lesson anchors
- [x] #4 pnpm check:hints, pnpm check:schemas, pnpm check:links and pnpm test pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read the five updated M6 lessons (L-006-01..05) and dump each B-006 question with official EN/FR stem and choices, explanation and hint.
2. Review subsections 001-013 in order: explanations for factual accuracy, clear conceptual teaching and accurate per-distractor notes (keep "Question ...", headers, sourceIndex lines and quoted official choice text exactly).
3. Review every hint against all four choices in EN and FR for direct or indirect identification/elimination across levels; convert leaky ladders to neutral single-level pointers with singleLevelReason; keep EN/FR equivalent and French typography per docs/french-style.md.
4. Verify every lessonLink/lesson citation points at a section that teaches the topic.
5. Run check:explanations --category B-006, check:hints, check:schemas, check:links, import:check, lesson originality, typecheck, test. No Apple/xbuild/swift runs (coordinator M4 figure audit active).
6. Commit content changes and record results in notes.

Owner decision 2026-12-08: B-001 and B-003-B-008 explanations remain English-only (body.fr null) with the existing app fallback for now; hints must stay equivalent in EN/FR.

PR #1427 review fix: qualify connector sealing by the specified product rating, retain Type N as the exam-keyed answer and official quotations, then run focused explanation validation and tests before review.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Content commit 02584315ebb4064c8af52ebab79132fb375f52a9: 37 explanation files and 39 hint files in content/{explanations,hints}/b-006 changed; official quotes, headers, sourceIndex format and citations unchanged (script check: 0 quote mismatches). Owner decision 2026-12-08 applied: explanations remain English-only (body.fr null), hints kept EN/FR equivalent.
Per-subsection review:
- 001: fixed 001-004 diameter note, 001-005 why coax tolerates burial, 001-008 direction of impedance change, 001-009 three distractor notes (wrong 'special line-length' claim; concrete quarter-wave cases). Hints 001-005/001-007 neutralized; NBSP in guillemets 001-008/010.
- 002: hints 002-002/003/011/009 no longer say 'balanced' (eliminated coax/waveguide/twisted pair); stub notes 002-008/010 clarified.
- 003: hints 003-001/003-010 neutral, 003-010 EN/FR now equivalent (was 'difficult weather' vs 'givrage'); 003-007 no table label; BNC/SMA/Type N notes concrete.
- 004: removed 'being tested'/'simply incorrect' wording (004-001, 004-009); 004-005 sqrt(f)/f loss trend; 004-010 SWR note.
- 005: hints 005-001/003/004 neutral; 005-009 (scout risk) verified accurate, clarified that reflected/forward gives reflection coefficient converted to SWR, matching L-006-02; 005-005/008 notes.
- 006: hints 006-001 (FR mistranslation 'raccordement radio') and 006-002 (leaked 'transceiver'); 006-011 H2 now a self-check instead of numeric setup; tuner/transformer notes accurate.
- 007: polarization hints neutral (007-003/004/005/011); 007-011 link moved from mobile-whip subsection to #polarization; 007-001/002 magnetic-field notes now teach E-H relationship; 007-010 explains ground shorting horizontal E.
- 008: 008-011 '360 m' note now teaches; 008-007 hint simplified.
- 009: hints 009-003/004 no longer imply one-sided direction; 009-005/008 neutral; 009-011 '3.0 dB' note.
- 010: 010-003 150/f vs 143/f explanation clarified; 010-006 two near-duplicate radiation-angle notes; 010-011 eighth-wave note.
- 011: 011-006/011-009 meta wording removed; 011-005 hint simplified.
- 012: 012-007 correct note aligned with L-006-05 harmonic discussion; 012-002/012-004 notes.
- 013: 013-002/007 hints; 013-005/006/007 notes; NBSP before ':' in FR hints (006-011, 008-003, 008-011, 010-003, 011-002, 012-001, 012-009, 013-003/004/005/009).
Checks: check-explanations B-006 140/140, 420 notes; full 984/984, 2952 notes; pnpm check:hints 984 files pass (first run flagged 2 question-fragment copies in 002-009 FR and 005-004 EN, reworded); check:hints:self-test passed; check:schemas 61/61; check:links pass; import:check pass; typecheck pass; pnpm test pass (251, 23, 127, 304); lesson-originality:all 0 issues. swift test not run (coordinator's figure audit active).
Risks: subtle leakage, bilingual equivalence and pedagogy are manual judgements; FR straight vs typographic apostrophes remain mixed (pre-existing, not normalized).

Review fix round on 98fedf99 (content commit 65d6bab967ac8b01c43fe075d0e0fcd8741c22b9):
1. HINT b-006-006-002 now 'Review antenna tuners.' / 'Revoyez les blocs d’accord.' (stem topic only; no function named; checked against all four options EN/FR).
2. EXP b-006-005-009 uses |Γ|: SWR = (1 + |Γ|) / (1 - |Γ|); worked example 25-ohm load on 50-ohm line, Γ = (25 - 50)/(25 + 50) = -1/3, |Γ| = 1/3, SWR = (4/3)/(2/3) = 2:1. Matches L-006-02 unsigned coefficient = (SWR - 1)/(SWR + 1).
3. EXP b-006-001-004 correct paragraph and sourceIndex 1 now say equal diameter ratio gives equal impedance with the same dielectric (Z0 ∝ ln(D/d)/√εr); a different dielectric needs a different ratio.
4. EXP b-006-004-009 states the exam assumption: same coax and frequency, matched load; matched-line dB loss proportional to length (matches L-006-02 worked example and its high-SWR caveat).
5. EXP b-006-001-009 verified and corrected: lossless line |Γin| = |ΓL| for any length, so input equals Z0 only with a matched load; lossy line Γin = ΓL·e^(-2αl), so a very long or very lossy line approaches Z0 without exactly reaching it. Quarter/half-wave notes now say 'on an ideal line' (real lines give very high/low, not infinite/zero).
Checks: check-explanations B-006 140/140, 420 notes; full 984/984, 2952 notes; check:hints 984 files pass; check:hints:self-test passed; check:schemas 61/61; import:check exit 0; check:links pass; pnpm test pass (251, 23, 127, 304). No Apple lanes or swift test (iOS reference train running).

Final verification on source head 2a0d80ddee77365ecbca99181cbaec276404d7d3: subsection-by-subsection review and quote preservation are recorded above; commit 02584315ebb4064c8af52ebab79132fb375f52a9 documents review of all 140 explanations and bilingual hints; review fixes are in 65d6bab967ac8b01c43fe075d0e0fcd8741c22b9. Coordinator reports internal reviewer APPROVE on this source head. Rechecked: package check:explanations B-006: 140 files, 140 references, 420 per-choice notes, 140/140 present; check:hints: 984 hint files for 984 active Basic questions; check:hints:self-test passed; check:schemas: 2071 validation targets, 61 tests passed, 0 failed; check:links: Markdown relative links verified; pnpm test: content-tools 251/251, morse 23/23, calculator 127/127, web 304/304, ancillary script checks passed; import:check and typecheck passed. Hint checker verifies lesson IDs, subsection coverage, and section anchors; explanation checker verifies lesson citations, supplementing the recorded topical review. Coordinator independently reports DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer swift test --package-path ../canadian-ham-task-96.12/packages/content-swift: 27 tests passed, including 10 Darwin MarkdownLessonContentTests renderer tests. No Apple app build or test run in this finalization. An initial pnpm check:explanations --category B-006 failed because the root has no such script; the correctly scoped package command passed as above.

PR #1427 Copilot review on e6433c2b30571b200a344683c42e406346a3c477 identified a factual issue in EXP-B-006-003-006: BNC connectors can have interface gasket seals and weather-sealed SMA variants exist. Correct the overgeneralizations while retaining Type N as the exam-keyed answer. Await renewed review.

PR #1427 fix committed as ade38e2a4ad1a1768353badabfbf33e399cf82ff: Type N remains the exam-keyed answer; BNC and SMA sealing variants and product-specific sealing ratings are acknowledged. Official question and choice quotations remain unchanged. Focused package check:explanations --category B-006 passed: 140 files, 140 question references, 420 per-choice notes, 140/140 explanations. node --test packages/content-tools/test/check-explanations.test.ts: 16 tests passed, 0 failed, 0 skipped. git diff --check passed. Await review; task remains In Progress.

Final review after PR #1427 connector-sealing fix: coordinator reports reviewer APPROVE on head 1ef330da71c799d64968198614fc75d5c689d81b and an independently passing B-006 explanation validation. Focused validation and 16/16 tests are recorded above; earlier required hint, schema, links and pnpm test results remain applicable to the unchanged hints and tooling. Prior coordinator-reported macOS Swift content package result remains 27/27 passed, including 10 Darwin renderer tests. No Apple app suites were run for this finalization.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Reviewed B-006 explanations and bilingual hints for clarity, preserving official question and choice quotations and existing English-only explanation fallback. Corrected the connector-sealing overgeneralization while retaining Type N as the exam-keyed answer. Reviewer approved head 1ef330da71c799d64968198614fc75d5c689d81b and independently passed B-006 explanation validation. Focused explanation validation: 140/140, 420 notes; focused tests: 16/16. Prior hint, schema, links and pnpm tests passed; coordinator reported Swift content package 27/27 including 10 Darwin renderer tests. Pedagogy and bilingual equivalence involve manual judgment.
<!-- SECTION:FINAL_SUMMARY:END -->
