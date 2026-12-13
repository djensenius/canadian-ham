---
id: TASK-29
title: Check VoiceOver reading of focusable tvOS About cards
status: Done
assignee:
  - '@pi-worker'
created_date: '2026-10-02T08:06:00Z'
updated_date: '2026-12-13T02:56:57Z'
labels:
  - apple
  - tvos
  - accessibility
  - owner-waived
milestone: m-0
dependencies: []
priority: low
ordinal: 53000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Why: task-1.4 made each tvOS About card (attribution, disclaimer, privacy, sources) one focusable element so the remote can reach them. Combining a card into one element may make VoiceOver read the whole card as a heading (it inherits the title's header trait) and may drop the English language tag on legal text inside the French UI. The accessibility audit passes, but only a listening check on a device or simulator with VoiceOver confirms it.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Manual VoiceOver listening check (title heading speech; English voice for legal text in the French UI) was NOT performed and is waived by the owner as accepted risk on 2026-12-13 (decision-1); no speech result is claimed
- [x] #2 Structural EN/FR evidence and the owner listening steps are recorded in docs/accessibility.md and labelled as not listening evidence
- [x] #3 The tvOS suite, including the unmodified accessibility audits, passed 26/26 via xbuild with the structural change (per-test results in the task notes; merged in PR #1030)
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Inspect tvOS About focus/heading/language structure and capture EN/FR focused-card labels and debug descriptions with targeted UI tests before changing semantics.
2. Keep the existing visual cards and one remote focus stop per card; remove inherited whole-card Header traits and provide a single attributed legal-card label with explicit English body runs if needed. Extend structural EN/FR assertions without weakening audits.
3. Run targeted About tests and the existing tvOS UI/full suite through nohup xbuild with grep polling on Apple TV 4K (3rd generation); run localization/text-source checks.
4. Document structural evidence and exact owner VoiceOver listening steps; leave AC1/AC2 pending and TASK-29 In Progress, check AC3 only on passing suite, commit and push (no PR).
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Structural verification complete in EN/FR on Apple TV 4K (3rd generation), tvOS 27.0: baseline and final focused debugDescription captures report StaticText/Focused and no literal Header for all five cards (Bank included). The snapshot format does not expose every UIKit trait or attributed language run; no listening claim is made. Before: title child .isHeader plus implicit .combine and separate en-CA legal child labels. After: one explicit attributed label from the visible strings, title-only h2 run, normal body runs, en legal bodies/fr-CA French titles, aggregate .isHeader removed, .combine retained (no guarded .ignore or audit exceptions).
Added EN/FR UI assertions for single combined label, remote focus order, title/body/full legal paragraphs, StaticText and no reported Header; keepAlways full debugDescription attachments. Added TVAboutCardText unit tests for per-run headings/languages. Targeted xbuild About+metadata run passed 7/7 including existing light/dark About audits; pnpm check:apple-l10n and node scripts/check-apple-text-sources.ts passed. Full tvOS suite running via nohup/xbuild.
AC1/AC2 evidence: structural verification done; listening check pending owner. Exact owner EN/FR VoiceOver steps and structural limitations are documented in docs/accessibility.md; label/Attributes excerpts are in docs/evidence/tvos-about-card-accessibility.txt. TASK-29 remains In Progress.

Implementation code commit: 0e5a284d92d961477d2c92b6066d3d27bd26399d on task-29-tvos-about-voiceover. No PR opened. Test guard reports no guarded changes, so no Test-guard-approved marker is needed.

AC3 verified: full CanadianHamTV xbuild suite PASS, 26/26 (8 unit + 18 UI), including the unmodified default accessibility audits; UI duration 475.474 seconds (under 30 minutes). Command (nohup background; grep polling, shared build lock respected):
DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer xbuild -project apps/apple/CanadianHam.xcodeproj -scheme CanadianHamTV -destination 'platform=tvOS Simulator,name=Apple TV 4K (3rd generation)' -resultBundlePath /Users/david/.cache/task-29/tvos-full.xcresult test CODE_SIGNING_ALLOWED=NO
Per-test full-suite results:
CanadianHamTVTests.CanadianHamTVTests.testAppBundleContainsOnlyBasicQuestionBankResources: PASS (1.186s)
CanadianHamTVTests.CanadianHamTVTests.testBundledQuestionBankLoadsForTVApp: PASS (0.031s)
CanadianHamTVTests.CanadianHamTVTests.testTVAboutCardTextKeepsHeadingOnTitleAndEnglishOnLegalBodyRuns: PASS (0.001s)
CanadianHamTVTests.CanadianHamTVTests.testTVAboutCardTextUsesInterfaceLanguageForNonLegalBody: PASS (0.001s)
CanadianHamTVTests.CanadianHamTVTests.testTVHintLadderHelpRecordingAndLessonAnchors: PASS (0.539s)
CanadianHamTVTests.CanadianHamTVTests.testTVPracticeQuestionDrawStaysInCategoryAndShufflesAnswers: PASS (0.019s)
CanadianHamTVTests.CanadianHamTVTests.testTVPracticeSeedsVaryAcrossSessionIDs: PASS (0.019s)
CanadianHamTVTests.CanadianHamTVTests.testTVReferencePointersAreHiddenBecauseReferenceSheetIsUnavailable: PASS (0.001s)
CanadianHamTVUITests.CanadianHamTVUITests.testAboutAccessibilityAuditLightAndDark: PASS (16.652s)
CanadianHamTVUITests.CanadianHamTVUITests.testAboutCardsExposeCombinedLabelsInEnglish: PASS (10.915s)
CanadianHamTVUITests.CanadianHamTVUITests.testAboutCardsExposeCombinedLabelsInFrench: PASS (10.587s)
CanadianHamTVUITests.CanadianHamTVUITests.testAboutLowerSectionsReachableWithRemote: PASS (14.087s)
CanadianHamTVUITests.CanadianHamTVUITests.testAboutShowsReleaseAttributionDisclaimerAndBankVersion: PASS (5.238s)
CanadianHamTVUITests.CanadianHamTVUITests.testCategoryGridAccessibilityAuditLightAndDark: PASS (14.457s)
CanadianHamTVUITests.CanadianHamTVUITests.testCategoryGridNavigatesToMorse: PASS (8.809s)
CanadianHamTVUITests.CanadianHamTVUITests.testFocusRingEvidenceScreenshots: PASS (64.489s)
CanadianHamTVUITests.CanadianHamTVUITests.testLayoutEvidenceScreenshots: PASS (84.753s)
CanadianHamTVUITests.CanadianHamTVUITests.testLessonTryItRevealsOnRemoteFocusAndSelectWithAccessibilityLightAndDark: PASS (89.976s)
CanadianHamTVUITests.CanadianHamTVUITests.testMorseAccessibilityAuditLightAndDark: PASS (14.458s)
CanadianHamTVUITests.CanadianHamTVUITests.testMorseScreenShowsPlaybackControls: PASS (7.290s)
CanadianHamTVUITests.CanadianHamTVUITests.testPracticeAccessibilityAuditLightAndDark: PASS (31.136s)
CanadianHamTVUITests.CanadianHamTVUITests.testPracticeHintLadderLessonLinkAndAudit: PASS (56.864s)
CanadianHamTVUITests.CanadianHamTVUITests.testPracticeInteractionUsesConfiguredLanguageShowsFeedbackAndAdvances: PASS (13.720s)
CanadianHamTVUITests.CanadianHamTVUITests.testPracticeKeepsQuestionBankWhenContentLibraryFails: PASS (4.746s)
CanadianHamTVUITests.CanadianHamTVUITests.testPracticeOneLevelHintHasNoHint2AndNonPracticeScreensHaveNoHint: PASS (14.842s)
CanadianHamTVUITests.CanadianHamTVUITests.testRemoteMenuReturnsPracticeAndAboutToCategoryGrid: PASS (12.456s)

Other validation: baseline EN/FR captures passed 2/2; targeted About + attributed-run tests passed 7/7 (testAboutAccessibilityAuditLightAndDark, testAboutCardsExposeCombinedLabelsInEnglish/French, testAboutShowsReleaseAttributionDisclaimerAndBankVersion, testAboutLowerSectionsReachableWithRemote, testTVAboutCardTextKeepsHeadingOnTitleAndEnglishOnLegalBodyRuns, testTVAboutCardTextUsesInterfaceLanguageForNonLegalBody). Final EN/FR UI assertion refinements (exact approved RBR-4/source references and aggregate-only Attributes Header check) passed 2/2 in about-final-labels.xcresult; production code unchanged from the full run. All xbuild logs/result bundles are under /Users/david/.cache/task-29/ (about-baseline, about-targeted, tvos-full, about-final-labels). Final captures are committed in docs/evidence/tvos-about-card-accessibility.txt; full debug descriptions are keepAlways attachments in xcresults.

pnpm check:apple-l10n PASS (catalogue unchanged); node scripts/check-apple-text-sources.ts PASS; pnpm check:apple-network PASS (78 Swift files; initial new assertion used a broad URL prefix, corrected to the exact already-approved RBR-4 citation without changing any allowlist); node scripts/check-test-guard.mjs --self-test PASS; node scripts/check-test-guard.mjs --base df921d06 --head 0e5a284d92d961477d2c92b6066d3d27bd26399d PASS/no guarded changes; git diff --check PASS. XcodeGen ran twice; generated project files match byte-for-byte. Focused card widths/heights match all ten baseline EN/FR captures; scroll Y origins vary by up to 5 pt while settling, so no exact-position claim is made.

Skipped iOS/macOS/visionOS test suites because changed app/helper source and tests compile only in the tvOS targets (project.yml verified). No web/package changes, so no unrelated pnpm typecheck/test suites. No visual restyling, official text changes, catalogue edits, audit exceptions or new networking.

AC1/AC2 remain unchecked: structural verification done; listening check pending owner. Follow the exact EN/FR tvOS VoiceOver steps in docs/accessibility.md; verify title-only heading speech and an English voice for every attribution/disclaimer legal paragraph before checking those criteria. TASK-29 intentionally remains In Progress pending that human verification and review.

Review notes applied (coordinator): legal paragraphs tagged en-CA via BankLanguage.english.accessibilityLanguageCode (matches the project's convention); the UI Header check is commented as evidence only (the baseline showed no Header either); listening steps now say a physical Apple TV is required (VoiceOver isn't in the tvOS Simulator), add the Back triple-click shortcut and the correct Language menu path, and give the expected speech plus what each outcome means. AC3 is unticked: the change was made pre-emptively (tvOS suite 26/26); whether VoiceOver honours the inline heading level is an untested bet that the owner's listening check settles. If no heading is spoken anywhere, the coordinator decides whether to add a separate heading element.

TASK-87 2026-11-03: owner steps and evidence format for this task are indexed in docs/release/owner-gates.md (Sitting 3: Apple TV; AC#1-#2 VoiceOver listening check). The guide restates and links these criteria without changing them.

TASK-102 2026-12-13 (decision-1): MANUAL ACCEPTANCE WAIVED. Original AC #1 (VoiceOver reads each About card title as a heading and the body as normal text) and AC #2 (English voice for English legal text in the French UI) were NOT performed: no physical Apple TV listening check happened and no speech result exists. The owner assumes the behaviour is acceptable unless bugs are reported; a reported bug reopens this work as a new task. Original AC #3 was a conditional fix-and-suite criterion; its evidence (full CanadianHamTV suite 26/26) is recorded above and is now AC #3. The structural captures are not listening evidence. docs/accessibility.md carries the dated waiver note.

TASK-102 review fix 2026-12-13: AC renumbering map: old #1 and #2 (listening) -> new #1 (waiver, not performed); new #2 is the structural-evidence documentation; old #3 evidence -> new #3. Earlier notes saying "AC1/AC2 pending" use the old numbers. See docs/release/readiness.md.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Closed as OWNER-WAIVED (decision-1, 2026-12-13), not as a passed listening check. Delivered the tvOS About-card structural change (one attributed label per card, title-only heading metadata, English legal-body runs) with tvOS suite 26/26 and EN/FR structural evidence. The VoiceOver listening check was never performed and its result is unknown; the owner accepted that risk. Follow-up only if the owner reports a bug.
<!-- SECTION:FINAL_SUMMARY:END -->
