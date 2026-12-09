---
id: TASK-96.20
title: Correct bilingual answer-choice identity mapping
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-09T04:32:51Z'
updated_date: '2026-12-09T04:51:08Z'
labels: []
dependencies: []
parent_task_id: TASK-96
type: bug
ordinal: 199000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner authorized investigation and correction after B-004-003-009 exposed swapped French distractors: official English indexes 2 and 3 pair Collector/La source and Source/Le collecteur. English fallback explanations appear under the wrong French choice on web and Apple. The import model pairs languages by source position; the extent across the active bank, effects on scoring, shuffling and persisted answers require investigation. Preserve official question and answer text and existing offline/privacy guarantees.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Audit the active Basic and Advanced banks for bilingual answer-order mismatches and document verified affected questions and any scoring or saved-answer impact.
- [ ] #2 French and English choices, correctness and explanation notes correspond to the same semantic answer on every affected app surface without altering official text.
- [ ] #3 Investigate ambiguous historical answer identities and obtain the owner decision before changing their presentation or interpretation; validate selected compatibility handling.
- [ ] #4 Focused regression tests cover affected real questions on web and relevant Apple surfaces, including incorrect distractors and correct-answer scoring.
- [ ] #5 All affected content, schema, web and Apple targeted checks pass, and required full platform suites are selected by target membership in the merge batch.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
Investigation-only step (no source/bank/docs/fixture changes):
1. Locate official Basic and Advanced source files and generated banks; confirm how importers pair EN/FR choices by source position and how correct answer is derived.
2. Mechanically check correct-answer position agreement EN vs FR in official sources for both banks (provable swaps).
3. Build safe local heuristic inventories of possibly mismatched distractors (numbers/units/formulas/symbols/cognates/lexicon pairs) with explicit confidence tiers; manually verify flagged candidates; record what is not checked.
4. Trace scoring, shuffling, language switch, persisted/imported records (web IndexedDB/export, SwiftData, watch/tv/vision) and current tests to assess impact.
5. Record findings, owner-facing options for ambiguous historical selections, and proposed small PR slices/tests in notes. Leave task In Progress, ACs unchecked.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Owner decision: audit both Basic and Advanced banks for bilingual option identity mismatches. Legacy saved attempts do not record answer language; investigate the evidence and propose a treatment to the owner before choosing one. Do not claim reconstruction of ambiguous historical choices.

Investigation step 1 (worker, HEAD bfcf5aae base; no source/bank/docs/fixture changes):

SOURCE MODEL: Basic+Advanced delimited TXT have separate correct_answer_{en,fr} and incorrect_answer_{1..3}_{en,fr} columns; basic-importer.ts and advanced-importer.ts questionFromRow pair EN field 2+i with FR field 7+i as sourceIndex i, isCorrect only for 0. Correct answers therefore cannot be positionally swapped; only distractors 1-3 can mis-pair. Verified generated questions.json == source fields for every answer (Basic 984/984 rows, Advanced 549/549, 0 field mismatches); pnpm import:check passes.

VERIFIED POSITIONAL MISMATCHES (all Basic, all distractor-only, correct idx0 aligned in both languages):
- B-004-003-009: EN idx2 = FR idx3, EN idx3 = FR idx2 (swap 2<->3).
- B-003-009-003: EN idx1 = FR idx2, EN idx2 = FR idx1 (swap 1<->2).
- B-003-009-002: EN idx1 = FR idx3, EN idx2 = FR idx1, EN idx3 = FR idx2 (3-cycle).
Advanced: 0 positional mismatches found by the methods below.

METHODS/CONFIDENCE (heuristic + targeted manual review; NOT an exhaustive semantic audit):
(a) numeric signature: Basic 143, Advanced 62 questions have 4 distinct numeric signatures matching by position (high confidence aligned); no question had a non-identity numeric match.
(b) translation-memory cross-pairing (same EN/FR answer strings reused across questions): flagged only B-003-009-001..004, B-004-003-009, B-004-004-003/005/010; manual check confirms only the 3 above are misaligned (others flagged via contamination).
(c) accent/article-normalised char-trigram 4x4 assignment: best permutation non-identity for Basic 96 and Advanced 42 questions; ALL 138 manually reviewed: only the 3 above are real swaps. Identity best with margin>=0.5: Basic 101/Adv 80; margin 0.2-0.5: Basic 235/Adv 119; weak lexical evidence <0.2: Basic 409/Adv 246 -> these 409+246 (and the 235+119 medium tier) have NOT been human-reviewed bilingually.
Non-swap translation nuances seen (not identity bugs, official text kept verbatim): e.g. A-004-001-005 idx3, B-001-014-005 idx0, B-005-003-004 idx2, B-002-006-010 idx1 - FR wording not equivalent to EN but no other choice corresponds.

IMPACT: scoring/readiness/Leitner use selectedSourceIndex===0 (engine-ts scoring.ts:46, progress.ts:140; AppleStudyEngine isCorrect==0) so correctness and scores are unaffected in both languages. Wrong surfaces: all 984 explanations are EN-only (fr null) with distractor notes keyed by sourceIndex, so FR UI shows EN fallback note under the wrong FR choice for the 3 questions (web explanations.ts/App.tsx, Apple Practice/Study/Learn feedback, watch WatchExplanationText, tv/vision); EN<->FR switch in a session or in exam history moves an incorrect selection to a different meaning. Lesson quizzes QZ-L-003-04-A (B-003-009-002) and QZ-L-004-02-A (B-004-003-009) include affected questions. No existing tests reference the 3 IDs or check bilingual alignment.

PERSISTENCE: only mock-exam attempt items store choicePermutation+selectedSourceIndex without answer language (web progressStore.ts ExamAttemptItem + export v1 + sync device rows; Apple StoredExamAttemptItem in ProgressStore SwiftData/export). Question progress and lesson-quiz attempts store correctness/IDs only. tvOS/visionOS/watchOS selections are session-only (no ProgressStore). Ambiguous stored values: B-004-003-009 {2,3}, B-003-009-003 {1,2}, B-003-009-002 {1,2,3} = 7 (question,index) pairs; idx0 and null unambiguous. Current language preference (or system) does not prove answer-time language.

OWNER DECISIONS NEEDED (none chosen):
D1 identity model: (1) keep sourceIndex = EN/source column position as the canonical semantic identity and add a verified FR display re-pairing for the 3 questions (override table keyed by question ID + source SHA, official text verbatim, original FR column index retained); or (2) introduce explicit per-language source indexes/semantic answer IDs throughout schemas, engines and apps (larger change).
D2 legacy ambiguous exam selections (7 pairs above; correctness never ambiguous): (A) interpret legacy index as EN/source identity (simple; FR-era picks may show the wrong FR meaning); (B) keep record unchanged but present these legacy incorrect picks as "incorrect, choice not recoverable" without naming a choice; (C) best-guess from current language preference (unreliable: system/switching, not recommended without disclosure); (D) migrate them to unknown/null selection (mutates user data and export round-trips; scoring kept).
D3 whether new exam items should record answer language/semantic ID (schema/export version change) so future records are unambiguous.

PROPOSED SMALL PR SLICES after approval: 1) content-tools: alignment override + importer validation + regression tests for the 3 IDs and a no-unexpected-mismatch heuristic check; 2) web rendering/notes/exam history + App tests (FR choice, notes, language switch, correct-answer scoring); 3) Apple iOS/macOS + watch + tv/vision rendering with targeted unit/UI tests; 4) persistence compatibility per D2/D3 with web+Apple import/export tests; 5) separate human bilingual review of unreviewed tiers (Basic 644, Advanced 365 questions in margin<0.5 tiers), by category.

Audit slice 2 (investigation only; no repo/source/generated/user-data changes):
Correction to slice 1: heuristic tiers (numeric/trigram/translation-memory) do NOT establish alignment or semantic equivalence; Advanced is not shown mismatch-free; only manually reviewed IDs count as audited.
Ledger: session-local, outside repo at /tmp/canadian-ham-task-96.20-audit/ (build_queue.py verifies generated==source for all 1533 questions and writes queue.json/csv with per-question heuristic tier, manual scope, verdict, EN->FR permutation, confidence; show.py prints text to terminal only; ledger.json holds IDs/permutations/brief findings, no official text). Scopes: full-semantic 40 Basic; choice-identity-only 3 (B-003-009-002 0312, B-003-009-003 0213, B-004-003-009 0132); positional-only prior pass 90 Basic + 42 Advanced X-tier; none 851 Basic + 507 Advanced.
Full manual EN/FR comparison of every choice, correct-answer correspondence and each distractor: Basic B-001-001..B-001-006, 40 questions (B-001-001-001..004, B-001-002-001..009, B-001-003-001..008, B-001-004-001..007, B-001-005-001..006, B-001-006-001..006). Results: correct answer corresponds in 40/40; positional mismatches 0 (all perm 0123); aligned-equivalent 36; aligned-minor-wording 2 (B-001-002-003 idx0/idx2, B-001-006-002 idx0); true non-equivalent distractors, not swaps, 2 (B-001-003-006 idx2 FR omits an EN condition; B-001-006-004 idx2 EN equipment-ownership condition vs FR authorization condition); unresolved 0. Both non-equivalences sat in heuristic tiers C/D, confirming heuristics miss semantic differences. Stems read for context only, not audited.
Next bounded subset: Basic B-001-007..B-001-012 (52 questions), then B-001-013..B-001-018 (58).

Audit ledger moved from temporary storage to session files/bilingual-answer-audit/ for persistence within this session. Preliminary 40-question review covers B-001-001..006; other questions are not yet fully reviewed. No source or user data changed.

Audit slice 3 (investigation only; no repo/source/generated/fixture/user-data changes). Ledger/scripts now at /Users/david/.copilot/session-state/47073ab4-5c54-4bbe-a6e3-7a55c13225f1/files/bilingual-answer-audit (ledger.json, build_queue.py, show.py, queue.json/csv); the old /tmp path is no longer used. Queue rebuilt; generated==source re-verified for all 1533 questions.
Full manual EN/FR comparison of every choice plus the meaning of the keyed answer for Basic B-001-007..B-001-012, 52 questions: B-001-007-001..011, B-001-008-001..008, B-001-009-001..009, B-001-010-001..010, B-001-011-001..010, B-001-012-001..004.
Results: positional mismatches 0 (all mappings 0123); keyed answer corresponds 52/52 (B-001-009-006 only approximately: different wording, same intended answer, medium confidence); same meaning 37; minor wording 10 (B-001-007-002, -007-005, -007-006, -007-008, -009-004, -009-009, -010-002, -011-002, -011-005, -012-001); approximate 3 (B-001-009-006 idx0 keyed, B-001-010-001 idx1, B-001-012-004 idx1); different-meaning wrong answers, not swaps, 2 (B-001-007-001 idx3, with idx1/idx2 approximate; B-001-011-006 idx2).
Unresolved: B-001-011-006 idx2, where the French wrong answer overlaps the keyed meaning and could be read as partly correct. This is ambiguity in the official content, not an app pairing defect; it needs an owner/expert note. 4 of the 5 non-identical cases sat in heuristic tier D and 1 in tier C.
Cumulative: full-semantic 92 Basic; choice-order-only 3 + 87 Basic and 42 Advanced; none 802 Basic and 507 Advanced. Next slice: B-001-013..B-001-018 (58 questions).

Audit slice 4 (investigation only; ledger at /Users/david/.copilot/session-state/47073ab4-5c54-4bbe-a6e3-7a55c13225f1/files/bilingual-answer-audit; queue rebuilt; generated==source re-verified for 1533). Full manual EN/FR comparison of every choice and the keyed-answer meaning for Basic B-001-013..B-001-018, 58 questions: B-001-013-001..011, B-001-014-001..011, B-001-015-001..011, B-001-016-001..011, B-001-017-001..010, B-001-018-001..004.
Results: positional mismatches 0 (all mappings 0123); keyed answer corresponds 58/58 (B-001-014-005 only approximately, medium confidence: the EN key names one qualification and the FR key names that qualification together with the one it presupposes, so the same privilege level); same meaning 46; minor wording 8 (B-001-013-004, -013-007, -014-001, -014-003 keyed and idx3, -014-004, -014-007, -014-010, -015-002); approximate 4 (B-001-013-008 idx1/idx2, B-001-014-005 idx0 keyed, B-001-014-011 idx1, B-001-016-008 idx2); different-meaning wrong answers 0; unresolved 0.
Cumulative ledger: full-semantic 150 Basic (B-001-001..018); choice-identity-only 3; positional-only 81 Basic + 42 Advanced; no manual review 750 Basic + 507 Advanced. Cumulative Basic verdicts: equivalent 119, minor wording 20, approximate 7, different-meaning wrong answers 4, positional mismatches 3; unresolved content ambiguity 1 (B-001-011-006). Next slice: B-001-019..B-001-025 (49 questions), which completes B-001.

Audit slice 5 (investigation only; ledger at /Users/david/.copilot/session-state/47073ab4-5c54-4bbe-a6e3-7a55c13225f1/files/bilingual-answer-audit; added helper add_entries.py, which refuses existing IDs; queue rebuilt; generated==source re-verified for 1533). Full manual EN/FR comparison of every choice and the keyed-answer meaning for Basic B-001-019..B-001-025, 49 questions: B-001-019-001..006, B-001-020-001..005, B-001-021-001..009, B-001-022-001..005, B-001-023-001..010, B-001-024-001..010, B-001-025-001..004. Ledger entries were written after each reviewed block (019-021: 20 questions; 022-025: 29 questions).
Results: positional mismatches 0 (all mappings 0123); keyed answer corresponds 49/49; same meaning 31; minor wording 17 (B-001-020-002, -020-003, -020-004 keyed, -021-009, -022-002, -022-003 keyed, -022-004, -022-005, -023-001 keyed, -023-005, -023-006 keyed, -023-007, -023-008, -024-010, -025-001 keyed, -025-002 keyed, -025-004); approximate 1 (B-001-023-003 idx2: the wrong answer names a different object in FR, medium confidence); different-meaning wrong answers 0; unresolved 0.
B-001 is now fully reviewed by hand: 199/199. Cumulative ledger: full-semantic 199 Basic; choice-identity-only 3; positional-only 77 Basic + 42 Advanced; no manual review 705 Basic + 507 Advanced. Cumulative Basic verdicts: equivalent 150, minor wording 37, approximate 8, different-meaning wrong answers 4, positional mismatches 3; unresolved content ambiguity 1 (B-001-011-006). Next slice: start B-002.

Audit slice 6 (investigation only; ledger at /Users/david/.copilot/session-state/47073ab4-5c54-4bbe-a6e3-7a55c13225f1/files/bilingual-answer-audit; queue rebuilt; generated==source re-verified for 1533). Full manual EN/FR comparison of every choice and the keyed-answer meaning for Basic B-002-001..B-002-005, 55 questions: B-002-001-001..011, B-002-002-001..011, B-002-003-001..011, B-002-004-001..011, B-002-005-001..011. Ledger entries were written after each reviewed block (001-003: 33 questions; 004-005: 22 questions).
Results: positional mismatches 0 (all mappings 0123); keyed answer corresponds 55/55; same meaning 40; minor wording 13 (B-002-001-002, -001-003, -001-007, -001-008 keyed, -001-010, -003-004 keyed, -003-005 keyed, -003-007, -003-008, -004-006, -004-010 keyed, -005-003 keyed, -005-009 keyed); approximate 1 (B-002-001-009 idx3 wrong answer, medium confidence); different-meaning wrong answers 1 (B-002-001-006 idx1 and idx2: EN and FR describe different calling procedures; high confidence; not a swap, because no other FR position matches; heuristic tier D-weak, another true difference the heuristic did not flag); unresolved 0.
Cumulative ledger: full-semantic 254 Basic; choice-identity-only 3; positional-only 66 Basic + 42 Advanced; no manual review 661 Basic + 507 Advanced. Cumulative Basic verdicts: equivalent 190, minor wording 50, approximate 9, different-meaning wrong answers 5, positional mismatches 3; unresolved content ambiguity 1 (B-001-011-006). Next slice: B-002-006..B-002-010 (44 questions), which completes B-002.

Correction to slice-6 next step: B-002 ends at subsection 009, so the next slice is B-002-006..B-002-009 (44 questions).

Audit slice 7 (investigation only; ledger at /Users/david/.copilot/session-state/47073ab4-5c54-4bbe-a6e3-7a55c13225f1/files/bilingual-answer-audit; queue rebuilt; generated==source re-verified for 1533). Full manual EN/FR comparison of every choice and the keyed-answer meaning for Basic B-002-006..B-002-009, 44 questions: B-002-006-001..011, B-002-007-001..011, B-002-008-001..011, B-002-009-001..011. Ledger entries were written after each reviewed block (006-007: 22 questions; 008-009: 22 questions).
Results: positional mismatches 0 (all mappings 0123); keyed answer corresponds 44/44; same meaning 28; minor wording 16 (B-002-006-001 keyed, -006-003, -006-004 keyed, -006-005 keyed [medium confidence: FR implies readability rather than stating it], -006-010 keyed and idx1, -008-001, -008-005, -008-006 keyed, -008-009 keyed, -009-001 keyed, -009-002, -009-003, -009-005, -009-007, -009-008, -009-011 keyed); approximate 0; different-meaning wrong answers 0; unresolved 0.
B-002 is now fully reviewed by hand: 99/99. Cumulative ledger: full-semantic 298 Basic (all of B-001 and B-002); choice-identity-only 3; positional-only 58 Basic + 42 Advanced; no manual review 625 Basic + 507 Advanced. Cumulative Basic verdicts: equivalent 218, minor wording 66, approximate 9, different-meaning wrong answers 5, positional mismatches 3; unresolved content ambiguity 1 (B-001-011-006). Remaining Basic sections still need a full meaning check: B-003 199 (21 subsections; includes known swaps B-003-009-002/003), B-004 63, B-005 142, B-006 140, B-007 87, B-008 55. Next slice: B-003-001..B-003-005.

Audit slice 8 (investigation only; ledger at /Users/david/.copilot/session-state/47073ab4-5c54-4bbe-a6e3-7a55c13225f1/files/bilingual-answer-audit; queue rebuilt; generated==source re-verified for 1533). Full manual EN/FR comparison of every choice and the keyed-answer meaning for Basic B-003-001..B-003-005, 42 questions: B-003-001-001..009, B-003-002-001..007, B-003-003-001..010, B-003-004-001..006, B-003-005-001..010. Ledger entries were written after each reviewed block (001-003: 26 questions; 004-005: 16 questions).
Results: positional mismatches 0 (all mappings 0123); keyed answer corresponds 42/42; same meaning 34; minor wording 7 (B-003-002-002 keyed, -002-005 keyed, -003-008, -005-003, -005-005, -005-006, -005-007); approximate 0; different-meaning wrong answers 1 (B-003-004-005 idx1: EN and FR name different transmitter defects, using the same two FR terms that B-003-004-004 keeps distinct; high confidence; not a swap; heuristic tier D-weak); unresolved 0.
Cumulative ledger: full-semantic 340 Basic (B-001, B-002, B-003-001..005); choice-identity-only 3; positional-only 52 Basic + 42 Advanced; no manual review 589 Basic + 507 Advanced. Cumulative Basic verdicts: equivalent 252, minor wording 73, approximate 9, different-meaning wrong answers 6, positional mismatches 3; unresolved content ambiguity 1 (B-001-011-006). Next slice: B-003-006..B-003-010 (36 questions; includes known swaps B-003-009-002/003, which need full-semantic review beyond their choice-identity check).

Audit slice 9 (investigation only; ledger at /Users/david/.copilot/session-state/47073ab4-5c54-4bbe-a6e3-7a55c13225f1/files/bilingual-answer-audit; queue rebuilt; generated==source re-verified for 1533). Full manual EN/FR comparison of every choice and the keyed-answer meaning for Basic B-003-006..B-003-010, 36 questions: B-003-006-001..009, B-003-007-001..006, B-003-008-001..006, B-003-009-001..004, B-003-010-001..011. Ledger entries were written after each reviewed block (006-008 plus 009-001/004: 23; 010: 11; the two swap upgrades below).
Results: positional mismatches 2, both already known and now fully reviewed: B-003-009-002 perm 0312 (3-cycle) and B-003-009-003 perm 0213 (idx1/idx2 swap). After re-pairing, all their choices are equivalent and both keyed idx0 answers correspond. No new mismatches; keyed answer corresponds 36/36. Same meaning 24; minor wording 10 (B-003-006-002 keyed, -006-003, -007-001, -007-002, -007-004, -007-005, -008-002 keyed, -008-003, -008-004, -010-004); approximate 0; different-meaning wrong answers 0; unresolved 0.
Upgrade method: a new helper, upgrade_entry.py, refuses unless the entry exists, has scope choice-identity-only and matches the expected permutation. It copies the prior record unchanged into priorEvidence, changes only scope, finding, unresolved, reviewer and date, and asserts no other entry changed. A backup was taken first (ledger.pre-slice9-upgrade.json). A diff against it shows only those 2 entries changed, priorEvidence equals the old record, and the permutations are unchanged.
Cumulative ledger: full-semantic 376 Basic (B-001, B-002, B-003-001..010); choice-identity-only 1 (B-004-003-009); positional-only 51 Basic + 42 Advanced; no manual review 556 Basic + 507 Advanced. Cumulative Basic verdicts: equivalent 276, minor wording 83, approximate 9, different-meaning wrong answers 6, positional mismatches 3; unresolved content ambiguity 1 (B-001-011-006). Remaining Basic without full review: B-003 121 (011..021), B-004 63, B-005 142, B-006 140, B-007 87, B-008 55. Next slice: B-003-011..B-003-015 (55 questions).

Audit slice 10 (investigation only; ledger at /Users/david/.copilot/session-state/47073ab4-5c54-4bbe-a6e3-7a55c13225f1/files/bilingual-answer-audit; queue rebuilt; generated==source re-verified for 1533). Full manual EN/FR comparison of every choice and the keyed-answer meaning for Basic B-003-011..B-003-015, 55 questions (count verified: 5 subsections x 11): B-003-011-001..011, B-003-012-001..011, B-003-013-001..011, B-003-014-001..011, B-003-015-001..011. No ledger entries existed beforehand for these IDs, so no upgrades were needed. A backup was taken first (ledger.pre-slice10.json); a diff confirms 0 existing entries changed or removed and 55 added. Entries were written after each reviewed block (011-013: 33; 014-015: 22).
Results: positional mismatches 0 (all mappings 0123); keyed answer corresponds 55/55; same meaning 37; minor wording 16 (B-003-011-001 keyed, -011-002, -011-011, -012-001, -012-002 keyed, -012-005, -012-006, -012-008 keyed, -013-009, -013-010, -014-002 keyed [medium confidence: EN length vs FR rhythm wording of the same timing idea], -014-004, -014-006, -015-002 keyed, -015-004 keyed, -015-008 keyed); approximate 2, both wrong answers at medium confidence (B-003-014-001 idx1: FR less specific; B-003-014-009 idx2: related but not equivalent interference descriptions; both heuristic tier D-weak); different-meaning wrong answers 0; unresolved 0.
Note B-003-014-004: FR uses one head term for two EN-distinct distractors (idx1/idx3), told apart only by parentheticals; recorded as minor.
Cumulative ledger: full-semantic 431 Basic; choice-identity-only 1; positional-only 49 Basic + 42 Advanced; no manual review 503 Basic + 507 Advanced. Cumulative Basic verdicts: equivalent 313, minor wording 99, approximate 11, different-meaning wrong answers 6, positional mismatches 3 (2 fully reviewed, plus B-004-003-009 checked for choice order only); unresolved content ambiguity 1 (B-001-011-006). Next slice: B-003-016..B-003-021 (66 questions), which completes B-003.
<!-- SECTION:NOTES:END -->
