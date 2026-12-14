---
id: TASK-96.14
title: 'Explanation and hint clarity: B-007'
status: Done
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:45Z'
updated_date: '2026-12-09T14:51:15Z'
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
- [x] #1 Every explanation in content/explanations/b-007 is reviewed and clarified where needed without changing quoted official answer text
- [x] #2 Every hint in content/hints/b-007 is reviewed; EN and FR stay equivalent, follow docs/french-style.md and never identify or eliminate answer options
- [x] #3 Explanation and hint lesson links match the current lesson anchors
- [x] #4 pnpm check:hints, pnpm check:schemas, pnpm check:links and pnpm test pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read teaching, review, French and hint guides; inspect all 87 B-007 explanations and 87 bilingual hints against official EN/FR questions and choices and the updated L-007-01 (001-003), L-007-02 (004-006) and L-007-03 (007-008) lessons. 2. Clarify original explanation prose (correct-answer reasoning and technically accurate distractor notes) without changing quoted official text, sourceIndex format, citations or parser delimiters; keep English-only fallback. 3. Fix hint leakage (including both levels of B-007-006-005), EN/FR equivalence, French typography and lesson-link relevance; use neutral single-level pointers with singleLevelReason where a progressive hint would leak. 4. Run focused B-007 explanation/hint checks plus pnpm typecheck, test, check:schemas, check:hints (+self-test), check:links, import:check and lesson originality; no Apple lanes (coordinator's iOS merge-batch suite active).

Review follow-up: clarify B-007-006-007 bilingual ambiguity in the English fallback, preserve official quotations and validate the focused explanation.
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

Review round 1 fixes, commit 479ed73826631ad6312da48423eb56930b4c9d0b:
- Hint b-007-004-005: 'fading example' pointed at varying strength. Checked all four EN/FR options (variations, consistently weaker, consistently stronger, frequency shift). The new neutral pointer covers what happens at the receiver when one signal arrives over more than one ionospheric path; the link moves to L-007-02#absorption-and-fading, which covers absorption, multipath and polarization; singleLevelReason updated.
- Explanation b-007-004-010: idx1 and idx3 qualified. Wavelength depends on the phase speed in the medium and on frequency. The ionosphere (refractive index below 1) changes the local crest spacing, but no effect changes the transmitted frequency, and the wavelength is the original again back in air. The signal (group) speed in the ionosphere is below c, so it does not increase.
- Explanation b-007-007-011: now acknowledges that sporadic E is ionospheric refraction and that one Es patch can carry low VHF about 800-2200 km. Explains the exam model (ducting extends the tropospheric path; ordinary ionospheric refraction is the HF mechanism VHF passes through) without calling the key wrong. Official quotes unchanged.
- Kept the removal of the b-007-006-005 reference-sheet pointer, as the reviewer agreed.
Sources: Wikipedia Sporadic E propagation (single Es cloud 800-2200 km), Tropospheric propagation (ducting beyond 1600 km), Ionosphere (plasma refractive index < 1, frequency-dependent), plus standard plasma physics (v_group = c*n < c).
Checks: check-explanations --category B-007 87/87, 261 notes; check-hints --category B-007 --require-complete 87 OK; check:schemas 61/61; check:hints 984 OK; self-test passed; all explanations 984/984; content-tools test 251/251. No Apple lanes or swift test run.

Review round 2, commit ff4c508f5fdea1a3669f4f4caece082f21fac798: b-007-004-010 idx1 and idx3 no longer say 'slight'. The phase (crest) speed in the ionosphere exceeds c and sets a longer local wavelength, which can become much longer near the turning height. The group (energy and information) speed is below c and drops sharply near the turning height. Transmitted frequency is unchanged, and the wavelength returns to the original in air; the lasting shared change is polarization. Basis: cold-plasma relation n^2 = 1 - fN^2/f^2 (n < 1), v_phase = c/n, v_group = c*n, v_phase*v_group = c^2 (standard ionospheric radio texts, for example Davies, Ionospheric Radio; Wikipedia Ionosphere confirms n < 1 and frequency dependence). Checks: check-explanations --category B-007 87/87, 261 notes; check-hints --category B-007 --require-complete 87 OK; all explanations 984/984; check:schemas 61/61; content-tools test 251/251. No Apple or swift lanes run.

Review round 3, commit 76fb70452f108c2ba1b1df6ce4958b6232236af7: removed the universal phase, group and wavelength relations from b-007-004-010. idx1 now says refraction involves the medium (that is why the path bends), but a faster signal is not the shared effect; polarization is. idx3 says frequency is fixed by the transmitter, wavelength in a medium depends on frequency and phase speed and need not stay the same inside the ionosphere, and polarization is the shared effect. No claims about signal speed or the size or direction of the change. Consistent with L-007-02 (refraction, reflection and Faraday rotation change polarization); official choices and quotes unchanged. Checks: check-explanations --category B-007 87/87, 261 notes; check-hints --category B-007 --require-complete 87 OK; all explanations 984/984; check:schemas 61/61; content-tools test 251/251. No Apple or swift lanes run.

Final verification at source head 4c228bbccb79723bc08aaed8e9693073556f2f53: worker notes document review of all 87 explanations and 87 bilingual hints against the questions and current lesson anchors, including the review-round fixes; the coordinator reports internal reviewer APPROVE on this head. Official question sources and generated bank files are unchanged on this branch. English-only explanations retain the existing fallback per owner decision; hints remain bilingual.
Focused checks: check-explanations --category B-007: Explanation files verified: 87; Explanation question references verified: 87; Per-choice notes verified: 261; Question explanations present: 87/87. check-hints --category B-007 --require-complete: checked 87 hint file(s) for 87 active Basic question(s); completeness requirement enabled.
Final source-head checks: pnpm check:hints: checked 984 hint file(s) for 984 active Basic question(s). pnpm check:schemas: 61 tests, 61 pass, 0 fail; 2071 validation targets. pnpm check:links: Markdown relative links verified. pnpm test: content-tools 251 pass, morse-engine 23 passed, calculator-engine 127 pass, web 306 passed, all zero failures; quiet figure runner 6 scenarios passed and remaining gate self-tests passed.
Coordinator-reported Darwin renderer evidence: DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer swift test --package-path ../canadian-ham-task-96.14/packages/content-swift: 27 passed, including 10 Darwin MarkdownLessonContentTests. No Apple app build or test run here; content-only change.

Review follow-up on 0886e31ce1b531b255e58bdd684345e72e701cbd: reviewer f719bce3-7628-4d05-a4ae-5937c4fa99cb REQUEST CHANGES. B-007-006-007 French official choices 1 and 2 omit the English only qualifier and describe valid subsets of the keyed any-point answer; the English fallback must acknowledge this and identify the more complete ISED-keyed answer without changing official quotations. Reopened pending fix and review.

Review follow-up fix: B-007-006-007 English fallback now explains that French minimum and maximum choices omit only and are valid subsets, while ISED keys the more complete any-point answer; official choice quotations and fr:null remain unchanged. Focused validation: node packages/content-tools/src/check-explanations.ts --category B-007: 87 explanation files, 87 question references, 261 per-choice notes, 87/87 present. Focused tests: node --test packages/content-tools/test/check-explanations.test.ts: 16 tests, 16 pass, 0 fail, 0 skipped. git diff --check passed. Awaiting reviewer; no Apple suites run.

Coordinator reports reviewer APPROVE on source head 773d1cd9b248686e05ad021b1557c4b17efd3cdc after the French ambiguity fix; reviewer independently passed B-007 explanation and schema checks and 251 content-tools tests. The final source change only clarifies the English fallback for B-007-006-007; quoted official choices and fr:null remain intact.
Required checks rerun on that source head: pnpm check:hints checked 984 hint files for 984 active Basic questions; pnpm check:schemas validated 2071 targets and passed 61 tests, 0 failed; pnpm check:links: Markdown relative links verified; pnpm test passed content-tools 251, morse-engine 23, calculator-engine 127 and web 306, plus the figure-runner and other gate self-tests. Focused B-007 explanation validation passed 87/87 with 261 per-choice notes and explanation-check tests passed 16/16, 0 failed. git diff --check passed.
Prior coordinator-reported macOS content-swift result remains 27/27 passed, including 10 Darwin renderer tests. No Apple app suites: content-only change.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Reviewed all 87 B-007 explanations and bilingual hints, preserving official text, English-only explanation fallback and current lesson links. Clarified B-007-006-007 French choice ambiguity following review. Coordinator reports reviewer APPROVE on source head 773d1cd9b248686e05ad021b1557c4b17efd3cdc; focused explanation validation, required hints/schemas/links/tests and the previously reported 27/27 macOS content-swift tests passed. No Apple app suites for this content-only task.
<!-- SECTION:FINAL_SUMMARY:END -->
