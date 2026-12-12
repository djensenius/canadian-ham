---
id: TASK-96.4
title: 'Explanation and hint clarity: B-002'
status: Done
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:40:21Z'
updated_date: '2026-12-08T21:05:10Z'
labels:
  - content
dependencies:
  - TASK-96.3
parent_task_id: TASK-96
ordinal: 183000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review the original explanations (content/explanations/b-002) and hints (content/hints/b-002) for B-002 for clarity. This depends on the M2 operating procedures lesson task because lesson anchors and wording may change. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Every explanation in content/explanations/b-002 is reviewed and clarified where needed without changing quoted official answer text
- [x] #2 Every hint in content/hints/b-002 is reviewed; EN and FR stay equivalent, follow docs/french-style.md and never identify or eliminate answer options
- [x] #3 Explanation and hint lesson links match the current lesson anchors
- [x] #4 pnpm check:hints, pnpm check:schemas, pnpm check:links and pnpm test pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read teaching, review and French guides and inspect all 99 B-002 explanations and 99 bilingual hints against current M2 lessons and official questions without changing official text. 2. Improve original explanation clarity while preserving quoted distractors and required parser delimiters; keep English-only fallback per owner decision. 3. Fix bilingual hint clarity, semantic answer-option leakage, French typography and lesson-link relevance without identifying or eliminating choices. 4. Run focused explanation and hint checks, required pnpm checks and macOS content-swift tests; record per-subsection review and evidence.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Owner decision: keep B-002 explanations English-only with existing fallback for now; do not translate explanation bodies or change their parser. Hints remain bilingual and must be equivalent. Scout found 99 explanations and 99 hints; semantic hint leakage is not fully covered by automated checks.

Worker review (commit 5bfde928): every one of the 99 B-002 explanations and 99 hints reviewed against official EN/FR questions and the L-002-01..04 lesson sections. Explanations stay English-only (fr:null, owner decision); official text, quoted distractors, delimiters, IDs and citations are unchanged.
- B-002-001: explanation 001-009 idx1 clarified (calling straight away skips the gap and acknowledgement). Hints OK.
- B-002-002: explanation 002-008 now says Item comes from an older alphabet and the ITU word is India. Hints OK.
- B-002-003: explanations 003-003 (simplex = taking turns on one frequency), 003-004 (phone call says nothing about the direct path), 003-009/010 (LSB below 10 MHz, USB from 10 MHz up, with worked frequencies). Hint 003-007 changed to single level with singleLevelReason, because the old H2 pointed to the repeater input frequency (leak).
- B-002-004: hint 004-003 H2 reworded so it no longer says to leave room from the net (that eliminated the on-net option); 004-005 no longer points to a nonexistent testing section; 004-008 FR uses ISED term brouillage. Explanations OK.
- B-002-005: explanations 005-005 (R vs DE) and 005-006 (KN is called-station-only; KN is enrichment, not in the lesson). Hint 005-009 EN adds (QSK) to match FR.
- B-002-006: explanations 006-007 and 006-008 now use approximate decibel ratios (6 dB ~ 4x, exact ~3.98; 3 dB, ~1.2 dB, ~4.8 dB, ~7 dB). Hints 006-003, 006-005 and 006-011 changed to single level with singleLevelReason (old H2s eliminated tone/omission or single-dB-number options, or identified what +dB is measured against). 006-004/007/008 FR colon now preceded by NBSP; 006-010 FR force -> intensité. 006-004 stays two level (its stem already excludes the latitude and serial options).
- B-002-007: explanations 007-005 (idx2 is QRU) and 007-010 (QRP? asks whether to reduce power). Hints OK.
- B-002-008: explanation 008-010 rewritten (distress is highest, then urgency/emergency). Hints: 008-002 EN/FR aligned; 008-005, 008-008 and 008-009 FR wording fixed (008-009 was missing its object).
- B-002-009: explanations 009-002, 009-007 (NOT question: regulations do not require a log; distractors marked as true statements), 009-009 and 009-010 (12 h after, not 6 h before). Hints: 009-003 FR guillemets use NBSP; 009-004 link now points to take-bearings-from-your-own-station; 009-010 H2 EN/FR made equivalent (no 12-hour conversion, because the FR answers use 24-hour time) with a curly apostrophe.
Checks (all pass): check-explanations --category B-002 (99 files, 297 per-choice notes, 99/99); check-hints --category B-002 --require-complete (99 files); pnpm check:hints (984); check:hints:self-test passed; pnpm check:schemas (pass 61 fail 0); pnpm check:links verified; lesson-originality:all (Originality issues: 0); lesson coverage 100/100; pnpm test exit 0 (250/250, 23, 127/127, 304 passed); swift test content-swift (macOS) 27 tests, 0 failures. No app suites (content-only).
Follow-ups (out of scope): French hints in other categories still use ASCII spaces before colons and inside guillemets (about 58 colons and 6 guillemet pairs), so the B-002 NBSP use is now inconsistent with them; B-002 explanation French translation stays deferred.

Internal review requested changes on f42ea82976e03743c669779b3720f180da954e31: retained hints B-002-006-004 and B-002-009-010 may eliminate options; explanation B-002-001-009 incorrectly says a distractor skips a gap it actually waits for. Preserve progressive hints where a useful non-eliminating second level is possible; validate semantic leakage and targeted regression coverage.

Review fixes (worker, follow-up commit): explanation 001-009 idx1 now says the option waits for the transmission to end but then calls the wanted station straight away, so it skips announcing yourself and being acknowledged. Hint 006-004 is now a single-level pointer ('Review how to read voice signal reports.'), because its old L1 ruled out the latitude and serial-number options. Hint 009-010: L1 is a neutral conversion pointer; L2 is a method (the zone label gives the gap; work out whether local time is earlier or later, apply it, check the date) without saying behind/subtract. Restoring second levels for 003-007, 006-003, 006-005 and 006-011 was re-evaluated against the official options and content/hints/README.md self-test: every candidate L2 (digit/scale structure, what the dB figure measures, which signal or frequency must be heard) eliminates at least one option, so they stay single-level, with reasons rewritten per option. Checks: check-explanations B-002 99/99 (297 notes); check-hints B-002 --require-complete 99 files; check:hints 984; hints self-test passed; check:schemas pass 61 fail 0; check:links verified; originality issues 0; coverage 100/100; pnpm test exit 0 (250/250, 23, 127/127, 304); content-swift swift test 27 tests 0 failures.

Internal re-review APPROVE on 0a8057a37bd0013660e5ec577da4a7b53e6142d5: corrected distractor and UTC and signal-report hints; five single-level hints justified under the non-elimination rule. All 99 explanations and 99 EN/FR hints reviewed. B-002 explanation French remains the owner-approved existing fallback.

Reopened for PR #1425 Copilot finding. Plan: 1. Correct the B-002-009-010 sourceIndex 3 note, which mixed zones (7 AM local tomorrow at UTC-6 is 13:00 UTC tomorrow, 18 h after the 19:00 UTC net). 2. Recheck every calculation for this question in both zones. 3. Run focused B-002 explanation, hint and schema checks and the content-tools tests (no Apple lanes during the M4 figure run).

Fixed (commit 834684bf): B-002-009-010 sourceIndex 3 now says that at UTC minus 6, 7 AM tomorrow local is 13:00 UTC tomorrow, 18 hours after the 19:00 UTC net, and that the correct conversion keeps the same moment with the local clock six hours earlier on the same date. Rechecked in both zones: correct answer 19:00 UTC - 6 h = 13:00 local (same moment); sourceIndex 1, 1 AM tomorrow, is 19:00 + 6 h (07:00 UTC tomorrow), so the existing 'wrong direction' note stands; sourceIndex 2, 7 PM, is the unconverted UTC time. Official text and English-only fallback unchanged. Checks: check-explanations --category B-002 99/99 (297 notes); check-hints --category B-002 --require-complete 99 files; check:schemas pass 61 fail 0; content-tools tests 250/250 pass. No Apple builds or swift test (M4 quiet figure run active). Left In Progress for the coordinator to finalize.

Copilot PR review identified a mixed-time-zone arithmetic error in B-002-009-010; commit 834684bf compares both times in UTC and explains 7 AM local tomorrow is 13:00 UTC tomorrow, 18 hours after the 19:00 UTC net. Other distractor calculations verified. Focused explanation/hint and schema checks and 250 content-tools tests passed; internal review APPROVE on 47ac2197bfe2627f9e2de9f9fbf2ac14911e2de2. No Apple app tests: explanation data only.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Reviewed and clarified all B-002 explanations and bilingual hints while preserving official text, correct lesson links and English-only explanation fallback. Corrected UTC distractor arithmetic after Copilot review. Required checks, B-002-specific checks and 27 macOS content-swift tests passed.
<!-- SECTION:FINAL_SUMMARY:END -->
