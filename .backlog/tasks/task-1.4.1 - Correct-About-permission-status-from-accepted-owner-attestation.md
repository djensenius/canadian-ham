---
id: TASK-1.4.1
title: Correct About permission status from accepted owner attestation
status: Done
assignee:
  - '@pi-worker'
created_date: '2026-12-13T14:07:19Z'
updated_date: '2026-12-13T22:40:52Z'
labels:
  - apple
  - web
  - release
milestone: m-2
dependencies:
  - TASK-1.1
parent_task_id: TASK-1.4
priority: medium
type: bug
ordinal: 209000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
About screens still state that ISED permission has not been granted, contradicting the accepted owner attestation. Fix this user-visible status independently of final release-commit privacy evidence or manual acceptance. Preserve the current attribution/disclaimer as draft pending final release/legal wording review; do not invent written permission metadata, scope or professional review. Parent TASK-1.4 and the RC/release approval gates remain separate.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Web and shared iOS/macOS, tvOS and visionOS About status accurately reports that the project owner confirmed ISED permission, with no false not-granted/request-pending claim or fabricated reference/date/scope.
- [x] #2 Existing attribution/disclaimer and their draft/final-review distinction, English legal copy in French UI, language/accessibility tagging, bank/source/privacy fields and all existing audit calls remain intact.
- [x] #3 Relevant web tests, typecheck/build/URL checks, Apple localization/text-source checks and targeted affected-platform tests pass with actual per-test results recorded; no manual or legal acceptance is claimed and no release action occurs.
- [x] #4 The change is independently reviewed and follows normal CI/Copilot and affected-platform merge-batch gates without weakening/skipping automated checks or waiting for manual device QA.
- [x] #5 The web footer ISED notice no longer claims written permission is pending or a private-development build, states the owner confirmation and that public distribution stays subject to final review and separate approval, keeps English-in-French lang behaviour, and tests prevent contradictory claims on About.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Replace stale not-granted/pending About status with 'Draft attribution pending final release review. The project owner confirms that ISED permission was obtained.' in web i18n, shared iOS/macOS AboutView, tvOS, visionOS and Localizable.xcstrings; keep attribution/disclaimer, English legal tagging unchanged.
2. Update web/iOS/tvOS/visionOS About tests for exact new status and absence of old claim.
3. Fix stale docs note outside pinned permission record.
4. Validate: web About tests, typecheck/test/build:web/URL audit, Apple l10n/text-source/network checks, serial targeted xbuild per platform (iOS UI x2, tvOS, visionOS, macOS compile).

5. Coordinator-approved scope addition (review medium finding): replace the false 'Written permission is pending; this private-development build is not for public release.' sentence in web footerISED with owner-confirmation plus separate-approval wording; update i18n and About tests; refresh stale submission-notes paragraph and mark historical TV capture as pre-TASK-1.4.1. No Apple/catalog/test changes; no Apple/l10n rerun.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Start 2026-12-13T14:23:12Z: base 5ffaf399 (main d69b972c). Edited About status copy in web i18n, AboutView, tvOS, visionOS, Localizable.xcstrings (single key replaced, 3 locales English-only), tests on web/iOS/tvOS/visionOS, docs/content-licensing.md release item and docs/accessibility.md row. Web checks passed: vitest About test; pnpm typecheck; pnpm test (exit 0, web 314/314 tests, 19 files); pnpm build:web; audit:urls; check:links. Apple text-source self-test and check passed. Owned simulators created for targeted lanes (runtime iOS/tvOS/visionOS 27.2): see worker report. Apple l10n compile script waiting on shared xbuild lock held by another project.

Source commit 179bd860 (tree identical to tested working-tree diff sha 14b8cd9b1764). Checks (all exit 0, logs /tmp/t141): vitest About test pass; pnpm typecheck; pnpm test (web 314/314); pnpm build:web; web audit:urls; check:links; check-apple-text-sources self-test+check; pnpm check:apple-l10n (xbuild exportLocalizations + generic TV/Vision/Watch builds, BUILD SUCCEEDED x3, catalogue unchanged; compile checks only); check:apple-network; check-test-guard self-test + diff vs main. Apple targeted (owned sims, runtime 27.2): iOS 17 Pro C398990D testAboutShowsReleaseAttributionDisclaimerAndBankVersion passed 41.686s, testFrenchAboutKeepsLegalTextInEnglish passed 10.223s; tvOS BD61FF64 testAboutShowsRelease... 5.184s, testAboutCardsExposeCombinedLabelsInEnglish 10.144s, ...InFrench 10.139s, testAboutAccessibilityAuditLightAndDark 16.442s all passed; visionOS 172616E9 testAboutShowsRelease... 18.999s, testAboutAccessibilityAuditLightAndDark 24.472s passed; macOS shared CanadianHam target build (no macOS About UI test exists) BUILD SUCCEEDED. No watch test lane: no watch Swift source changed (only shared catalogue, compiled by generic watch build in l10n check). Not run: full Apple suites (merge batch), figure/title plans. AC #4 pending independent review/CI/merge batch. Parent TASK-1.4 AC #3/#4, TASK-1.2 and release gates untouched; no legal/manual approval claimed. Follow-up observed, not changed: web footerISED (i18n.ts) still says 'Written permission is pending; this private-development build is not for public release.'; docs/release/app-store/submission-notes.md line 74 says attribution is draft pending task-1.1.

Coordinator approved (2026-12-13) folding the web footer contradiction (reviewer medium finding) into this task as new AC #5 (existing ACs not renumbered). Merge-batch decision recorded: CanadianHamWatch compiles the shared Localizable.xcstrings resource, so the eventual full merge batch conservatively includes watchOS alongside iOS/macOS/tvOS/visionOS; no full suite now during review. Owned simulators T141 (iOS/tvOS/visionOS) confirmed deleted; worktree, caches and result bundles kept for the batch.

AC #5 evidence (commit fc454596337c1e12bdce44c84f3489d4da696388, web/docs only): footerISED now ends 'The project owner confirms that ISED permission was obtained; public distribution remains subject to final review and separate approval.' (en and fr alias, lang=en kept). i18n.test.ts and the About test in App.test.tsx assert the exact sentence, footer lang=en, and that document text has no 'permission is pending|private-development|not yet been granted|has been requested|not in effect'; both fail against the old string (mutation check, exit 1) and pass now. Checks (pipefail, exit 0): vitest i18n+About 3 passed; pnpm typecheck; pnpm test (web 314/314); pnpm build:web; web audit:urls; check:links; test-guard self-test and vs main. Also refreshed submission-notes paragraph (owner attestation / final wording review, no ASC paste or release authorization) and marked the historical tvOS capture as predating TASK-1.4.1 (artifact unchanged). No Apple Swift/catalog/project/test change in this round; Apple/l10n not rerun (prior 8 targeted UI passes and macOS build stand). AC #4 remains pending independent review, CI/Copilot and merge batch (full suites for iOS, macOS, tvOS, visionOS and, per coordinator, watchOS).

Coordinator accepts independent final APPROVE WITH NOTES on bda44c9495f20313a5b454db86ff9eaa5c544b8f: complete3-page full diff plus incremental page read. The medium contradictory footer is fixed in the approved scope, stale submission-note proof demand is corrected, and historical TV capture is labeled. Prior Apple source/catalog/test files unchanged by footer fix, so iOS2/2, tvOS4/4, visionOS2/2 and macOS build evidence remain valid; no repeated Apple checks. Full approved merge batch conservatively includes all five platforms because the catalogue is compiled as a shared resource. CI/Copilot and that batch are still pending under AC4; manual/device QA is not a blocker. Cleanup checkpoint verified all three owned simulators absent, active About worktree/results/current caches kept for batch.

Approved automated merge batch frozen on train-20261213-status-content commit d765f744bc40b2ec9212df921c55434785b47130 from current main60642b5e. Order: PR1468 sourcehead3cb4383dd111d62d71de67ad5352cc05e6157247, PR1472 f840376697409e080536d1e4e47c9170dc3eb2a6, PR1473 b7318b78c7879e12416bbe39aa08464ef2960d24. All current-head CI/Copilot approvals and internal reviews green before staging. Run full iOS default/macOS unit/tvOS/visionOS/watchOS suites once each, serial via xbuild on owned destinations (watch included for shared compiled catalogue). No figure/title plan required by these changes; this is not the RC pass or resolution of old Code56. Manual/device/legal qualification is separate and does not block engineering. No source edits while batch runs.

Frozen batch d765f744bc40b2ec9212df921c55434785b47130 failed iOS default qualification: xbuild exit65,428 total=423passed+2failed+3existing source-level skips; all222 unit tests passed. Failures are unchanged CanadianHamExamToolsUITests/testM1QuizRoundsFrenchLargestTypeDarkAndFullAccessibilityAudits (43.998s) and Light counterpart (43.906s), both first-round accessibility audit Code=-56 Audit failed to complete in time. No new exception/skip/retry; cause is not established as baseline or regression. macOS/tvOS/visionOS/watchOS full lanes NOT RUN after stop. Pre-Apple combined web/content/static/localization checks and macOS content-swift27XCTest all passed. Complete428 per-test JSON/Markdown, public xbuild logs/xcresult retained privately under subagent-artifacts/runs/product-batch-20261213. Independent evidence review approved accurate failure record, NOT merge qualification. AC4 stays unchecked and merges held; coordinator is isolating cause with targeted baseline analysis per merge-batch policy, not repeating the full suite or waiving automated failures. Owned iOS simulator removed, post-list equals baseline; DD/results preserved for diagnosis.

Coordinator reduced qualification batch: train-20261213-about-hints frozen2fd7b615670c3ef68c5d8c4cf4637d2f94e86206 frommain60642b5e, includes only approved1468=3cb4383d and1473=b7318b78. PR1472 provisionally withheld by standing batch-failure procedure after a one-sample association, not proven cause. Full macOS unit/tvOS/visionOS/watchOS lanes have not run before and will run once first; then iOS fullDefault is requalified once on this changed reduced batch (only previously failed platform rerun). All existing tests/audits/plans/assertions unchanged; no originalfigure/title scope, no manualQA or release gate waiver. Stop on any failure, oldfailed428-test batch remains evidence.

QUALIFYING reduced batch2fd7b615670c3ef68c5d8c4cf4637d2f94e86206 (1468+1473 only, no1472) passed all5fullplatforms serially: macOS226/226,tvOS26/26,visionOS19/19,watchOS56/56,iOS425PASS+3unchangedSKIP of428; no failures/retries. Public per-test leaves755 reconcile with summaries. Independent evidence review approved all4diff pages/source identity and complete outcomes, no high/medium findings. macOS incompatible iOSUI exclusion and unchanged iOS figure/title plan exclusions recorded; no RC/manual/hardware/legal signoff. Two priorfailed M1 audits pass in reducedsource, not a causal1472 verdict. Full per-test JSON/durations/commands/xcresults retained in subagent-artifacts/runs/reduced-batch-about-hints-20261213, compactall-results in PRbody. Reused exactinput Darwin27tests/localization evidence identified; localization uses xbuild, not report mistaken directxcodebuild wording. Complete code source matches approved pins; later changes onlyBacklog notes. Allowned devicesdeleted, no otherresourcesaffected. AC4 now satisfied by reviewed qualifyingbatch and exactheadCI/Copilot; normalmerges next.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Corrected stale About status consistently on web/iOS/macOS/tvOS/visionOS and the web footer using accepted owner attestation, preserving exact attribution/disclaimer, English legal tags in French UI and all original audits. Targeted tests/static/web checks passed; internalreview and exactheadCopilotCI approved. Reduced1468+1473 batch2fd7b615 passed all5fullplatforms with755total752PASS3existingSKIP, independent resultreview approved. No manual/legal/release acceptance claimed; parent1.4/RCremainopen. Oldthree-PR failures preserved and1472held separately. Allownedtestsimulatorscleaned; taskworktree removed aftermerge/checks.
<!-- SECTION:FINAL_SUMMARY:END -->
