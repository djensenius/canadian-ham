---
id: TASK-96.2
title: 'Explanation and hint clarity: B-001'
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-08T02:40:17Z'
updated_date: '2026-12-15T00:13:29Z'
labels:
  - content
milestone: m-2
dependencies:
  - TASK-96.1
parent_task_id: TASK-96
ordinal: 181000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review the original explanations (content/explanations/b-001) and hints (content/hints/b-001) for B-001 for clarity. This depends on the M1 regulations and policies lesson task because lesson anchors and wording may change. Official ISED question text, answer options and official reference material stay verbatim. Follow docs/teaching-guide.md, docs/lesson-review-rubric.md and content/hints/README.md. Prior passes: TASK-39, TASK-45.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Every explanation in content/explanations/b-001 is reviewed and clarified where needed without changing quoted official answer text
- [ ] #2 Every hint in content/hints/b-001 is reviewed; EN and FR stay equivalent, follow docs/french-style.md and never identify or eliminate answer options
- [ ] #3 Explanation and hint lesson links match the current lesson anchors
- [ ] #4 pnpm check:hints, pnpm check:schemas, pnpm check:links and pnpm test pass
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Use complete read-only audit d48a4bd4 on main12e7d49e as coverage evidence for all199 explanation/hint pairs and six current M1 lessons; revalidate each reported issue against actual official options and hints policy before editing. 2. Correct only confirmed original hint answer leakage in13 IDs and French colon spacing in9 fields (20 unique files with overlap); neutral single-level EN/FR topic pointers plus specific reasons only for genuine recall items where no safe second hint exists. Preserve all official bank/explanation/lesson content, IDs, anchors and metadata, existing neutral019004/005/006 hints and rationale fixes. 3. Record complete per-subsection review coverage and any rejected scout findings with reasoning. 4. Run focused hint/schema/import/link/explanation/content tests and Darwin content-swift via swift test, no Apple app suites in initial implementation. 5. Independent full-diff review, resolve feedback with targeted checks; before merge determine all affected app target resources and perform the required serialized merge-batch qualification under current policy, preserving raw failures and no automatic retries. No release action.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Complete read-only scope audit artifact: /Users/david/.pi/agent/sessions/--Users-david-Developer-canadian-ham--/subagent-artifacts/outputs/d48a4bd4-32f2-44dd-8079-b883bf68b0b8/task-96.2-full-b001-audit.md. All199 official question/explanation/hint pairs and EN/FR options checked against pinned ISED source and all six current M1 lessons; zero confirmed explanation accuracy/official-quote defects or stale links,13 reported hint leaks and9 French colon fields (2 overlap). This is audit evidence, not automated test pass or final parent completion. Existing children96.2.1/.2 preserved. Proposed minimal edits must be independently verified; no B005/held1472/blocked1434 scope.

Implementation commit 074626ba7bf5866002b951a0bace7abacefe261f (content hints + one content-tools regression test; Backlog metadata commits separate). Based on main 12e7d49e and scout audit d48a4bd4 (read-only; audit evidence, not a test pass).

CONFIRMED and fixed (13 answer-leaking hint files, each revalidated against the official EN/FR question, all four options, the marked correct answer, and content/hints/README.md self-test): B-001-001-001, 001-002, 009-006, 013-002, 013-009, 014-008, 015-001, 015-002, 016-008, 017-003, 017-004, 017-005, 017-008. Each now has one neutral EN/FR "Review/Revoyez ..." topic pointer plus a category-specific singleLevelReason (same vocabulary the 984 existing hint files use). Why each leaked: 001-001/002 Hint 2 stated that an Act grants legal powers (selects the Act); 009-006 Hint 1+2 defined the control operator job and told the learner to test each location against it (maps onto the answer); 013-002/009 Hint 1 split whole-contact vs per-transmission rules (eliminates two options) and Hint 2 timelines the start/end/30-minute pattern; 014-008 Hint 1 stated the third-party definition and Hint 2 applied it; 015-001/002 stated the lesser-privilege rule; 016-008 paraphrased occupied bandwidth; 017-003 said parts after the limit point change power (eliminates antenna-feed/tuner locations); 017-008 Hint 2 paraphrased the definition of gain. 017-004/005: the audit said Hint 2 names the 560 W option. That overstates it (Hint 2 gives no number), but Hint 1 states the decisive lesson fact (only Advanced changes the power row; Honours/Morse do not raise power), which lets a learner eliminate the higher-limit distractors, and Hint 2 points at the single row. Kept as a leak under the README elimination rule and fixed with a one-level pointer.
REJECTED: none of the 13. No scout finding about explanation prose existed to reject; audit reported none and I did not widen scope.

French colon spacing (9 fields, 2 overlapping with leak files 014-008 and 016-008, whose French text was replaced entirely so no ASCII-space colon remains): U+0020 -> U+00A0 before the colon only, no other text change, in 015-008 hints[1], 017-002, 017-007, 017-009, 017-010 hints[0], 019-002 hints[1], 024-003 hints[0]. Scan of all 199 B-001 FR hint fields: exactly these 9 had " :" and now none. (B-005 has 18 ASCII-space colons; out of scope, not touched, listed here for a possible follow-up.) Total changed hint files: 20 unique (13 leak + 7 colon-only). Untouched: B-001-019-004/005/006 neutral hints, all explanations (incl. 96.2.2 rationale fixes), lessons, banks, quizzes, apps, packages other than one test file. Script check (outside checkout): for all 20 files id/questionId/bankId/status/lessonLink/referenceSheetSection/licenseClass are identical to base; colon-only files differ only by U+00A0.

Regression test added only in packages/content-tools/test/check-hints.test.ts: (1) the 13 IDs stay single-level, EN starts "Review ", FR starts "Revoyez ", reason present, lesson link/bankId/id pinned; (2) no ASCII-space-before-colon in any of the 199 B-001 French hint fields. Both fail on base (verified by stashing content) and pass now.

FULL 199-ID COVERAGE RECORD (scout audit d48a4bd4, every explanation/hint/question triple reviewed; outcome after this task). Subsection: IDs (count) -> outcome. 001: 001-004 (4) -> 001,002 leak fixed; 003,004 no defect. 002: 001-009 (9) none. 003: 001-008 (8) none. 004: 001-007 (7) none. 005: 001-006 (6) none. 006: 001-006 (6) none. 007: 001-011 (11) none (96.2.2 rationale fix preserved). 008: 001-008 (8) none. 009: 001-009 (9) -> 006 leak fixed. 010: 001-010 (10) none. 011: 001-010 (10) none. 012: 001-004 (4) none. 013: 001-011 (11) -> 002,009 leak fixed (96.2.2 006 preserved). 014: 001-011 (11) -> 008 leak + colon fixed. 015: 001-011 (11) -> 001,002 leak fixed, 008 colon fixed. 016: 001-011 (11) -> 008 leak + colon fixed. 017: 001-010 (10) -> 003,004,005,008 leak fixed; 002,007,009,010 colon fixed; 001,006 none. 018: 001-004 (4) none. 019: 001-006 (6) -> 002 colon fixed; 004-006 96.2.1 neutral hints preserved. 020: 001-005 (5) none. 021: 001-009 (9) none. 022: 001-005 (5) none (96.2.2 005 preserved). 023: 001-010 (10) none. 024: 001-010 (10) -> 003 colon fixed. 025: 001-004 (4) none. Total 199/199 = 4+9+8+7+6+6+11+8+9+10+10+4+11+11+11+11+10+4+6+5+9+5+10+10+4. Audit also checked all 199 EN/FR questions and options against the pinned ISED source, option quotations in explanations, and all 199 hint lesson links against current M1 anchors (zero stale); this task re-ran check:hints/explanations/links and did not change those inputs. Not independently re-audited by me: explanation prose of the 186 untouched pairs (relied on audit + validators).

Local checks (all exit 0, raw logs retained privately): pnpm typecheck; pnpm test (content-tools 255, 127, plus web 321 etc.); pnpm check:schemas; pnpm import:check; pnpm check:links; check:explanations (984/984, 2952 notes); check:hints (984 files) and check:hints:self-test; check:quizzes; check:coverage; swift test in packages/content-swift on macOS with Xcode DEVELOPER_DIR (27 XCTest, 0 failures; Swift Testing run 0 tests). No Apple app xbuild/suites/simulators/figure plans/xcodebuild run. pnpm auto-ran an offline frozen install (no lockfile change).

REMAINING GATES: independent full-diff review; CI/Copilot; merge-batch Apple qualification. Hint JSON is bundled via content-swift/Apple resources, so affected targets likely all five (iOS, macOS, tvOS, visionOS, watchOS) per AGENTS.md target-membership rules; coordinator to confirm and run once in the serialized batch. ACs left unchecked until review/qualification; AC2 (EN/FR equivalence, no identify/eliminate) and AC4 local items are supported by this evidence but not yet reviewed; AC1 explanations have no edits needed per audit; AC3 anchors unchanged and validated by check:hints/check:links.

Correction to the previous note: the explanation prose of all 199 pairs (not 186) was relied on from the audit and validators; no explanation file was edited.

Independent review APPROVE WITH NOTES on c02a7478239b218d8b352b8860e828489dcbf3dc (all3 diff pages, all2 content-show pages). Coordinator disposition of N1: B-001-001-001/002 now reverse TASK-50.2 pilot two-level content, not the owner governing rule. The README A+C example is subject to its own no-answer/no-elimination self-test and permits one level with a specific reason where useful Hint2 leaks. Reading the actual four options shows the Act/regulation/department distinction selects or eliminates options here, so neutral single-level pointers are the conservative permitted application. No owner policy exception or broader single-level default is created; the useful distinction remains lesson/post-answer teaching, not these recall hints. A separate README clarification will be tracked rather than silently expanding this JSON-only scope.

Reviewer target-membership correction: required merge-batch full suites are iOS CanadianHamDefault, macOS units (documented incompatible iOS UI-target exclusion), tvOS and visionOS. project.yml bundles content/hints in CanadianHam/TV/Vision and CanadianHamTests, NOT CanadianHamWatch; content-swift has no resources. Earlier likely-all-five wording is superseded. Watch, figures and title sweeps are not required for this diff; no string catalogue/SwiftUI text changes. No tests depend on the old two-level shape of these13 IDs. Web build and URL/CSP audit still needed locally or in current green CI before merge. Initial implementation is not Apple qualification.

Ordinary merge (no rebase) of origin/main e1d81ca6d8cd1fd55de01fa1552e8e10dd38e5fb (TASK-111 status-doc refresh only vs base 12e7d49e) into this branch as merge 87d7cb260b4a24d4432e5d6cc3f7e87d164c04dc, no conflicts. Verified apps, packages, content, fixtures, scripts and .github trees are identical to reviewed c02a7478; only own Backlog files, TASK-96.2.3 and main's docs/release/owner-gates.md, readiness.md, docs/testing/evidence.md and TASK-111 differ. After merge: pnpm build:web, pnpm --filter @canadian-ham/web audit:urls and git diff --check all exit 0. No Apple, swift or full-suite rerun (metadata/docs-only merge). N1 and N4 are recorded above and in TASK-96.2.3. Apple merge-batch qualification (iOS, macOS units, tvOS, visionOS) is still pending; this is not an all-green claim.
<!-- SECTION:NOTES:END -->
