---
id: TASK-109
title: Make evidenced accessibility-audit timeouts nonblocking for engineering merges
status: Done
assignee:
  - '@worker'
created_date: '2026-12-14T19:45:47Z'
updated_date: '2026-12-14T20:11:38Z'
labels: []
milestone: m-2
dependencies: []
priority: high
type: chore
ordinal: 212000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner explicitly approved changing engineering-only merge policy: retain all audit tests and separate plans, record XCTest accessibility-audit Code=-56 timeouts as unresolved/nonblocking engineering validation, and keep actual accessibility findings, all other automated failures, incomplete results, and final release qualification blocking. This replaces prior engineering stop/merge requirements only for fully evidenced audit timeouts. It is not test deletion, a test-pass claim, a catch/retry handler, blanket quarantine or release/upload/deployment authorization.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 A dated accepted owner decision and AGENTS/testing guidance specify the exact engineering-only Code=-56 timeout disposition; tests/plans/audit calls/assertions remain unchanged and results remain failures, not passes.
- [x] #2 Qualification reviews require complete expected-test reconciliation and every failure to be an evidenced XCTest accessibility-audit domain Code=-56 timeout; actual findings, other failures/crashes, missing/truncated results and unknown diagnostics remain blocking.
- [x] #3 Release-candidate/accessibility/manual/legal/distribution gates remain distinct and uncleared; no automatic retry, new skip/exception, test deletion, upload/deployment/workflow or visibility/history action occurs.
- [x] #4 Existing M1/M5 qualification evidence is reassessed honestly under the new engineering policy, keeping 46-pass/2-timeout figure results and still-unrun platform suites explicit; no source PR is prematurely marked merged/qualified.
- [x] #5 Documentation/Backlog validation and independent policy review pass; approved policy is delivered by normal CI/Copilot PR workflow and completed owned resources are safely cleaned.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Read the policy seams and existing public figure results; record the dated accepted owner decision through Backlog CLI.
2. Amend only current testing/merge and release/accessibility guidance, preserving historical results and all executable tests/plans.
3. Append the existing-run engineering reassessment and four-lane pending plan to validation tasks without replacing criteria or branch-owned snapshots.
4. Run links, Backlog doctor, readback and diff checks; check only evidenced TASK-109 AC1–4, leave AC5 and task In Progress for independent review/PR, and commit locally.

5. Address independent review M1/M2/L1 in docs only: pin all four remaining lanes to the exact frozen integration and byte-identical build/test inputs; require human timeout-coverage comparison/escalation, and enumerate unchanged source skips versus selection exclusions.
6. Append dated TASK-65/65.1/65.1.1 review safeguards through CLI without changing historical criteria; validate links/doctor/readbacks/diffs, retain CLI EOF format warning, commit locally and leave AC5 pending.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Implementation 2026-12-14: accepted dated owner decision-3 created by CLI. AGENTS defines exact manual fail-closed PASS / DEFERRED TIMEOUT / BLOCKED disposition after complete required lanes; raw failures/exits retained, every selected case/count/status/detail reconciled, actual findings/all other failures/incomplete or unknown data block. README, accessibility, readiness, owner gates, release checklist and testing evidence point to it while preserving historical facts and release/previous manual-waiver boundaries. No executable classifier/retry/catch/filter/library/test/plan/audit/helper/assertion/handler/skip/exception/workflow/guard change. Notes appended only to this branch snapshots65/65.1/65.1.1; existing AC wording/statuses preserved; 96.1/96.9 and source worktrees untouched.
Existing public figure readback and frozen-source inventory/log/public-summary/all48single-run details agree:48expected/observed=46Passed+2Failed+0Skipped,xbuild65. Two exact audit-domainCode=-56timeouts at unchangedhelper344 remain Failed/unresolved, engineering DEFERRED TIMEOUT only; detailed names/messages/negative-evidence limits and coordinator-reviewed ancillary duplicate-class warning plus post-run simctl warning are in docs/testing/evidence.md. No tests ran or raw artifacts/old reviews rewritten. Four remaining full lanes iOSDefault/macOS/tvOS/visionOS NOTRUN; may proceed once after policy review, do NOT repeat consumed figure plan. Watch/title not affected. No sourcePR qualified/merged; PR1472 hold/1434 policy block unchanged, historical moving failures/data association not causal proof.
Validation: first pnpm check:links failed one new anchor; paused and coordinator authorized a punctuation-free heading/link correction, then pnpm check:links PASSED (Markdown relative links verified). backlog doctor PASSED (no duplicate IDs/self-dependencies/cycles); git diff --check PASSED. One Backlog multi-task append was rejected without changes; paused and coordinator authorized separate supported task edits, which succeeded. No alternate CLI/direct Backlog editing. pnpm lightweight link command initially populated ignored dependencies from cache (0 downloaded); no tracked lock/dependency change. No Apple/Node full suites, simulator/quiet wait/profiler, remote push/PR/main merge or release actions.
AC1–4 checked only for recorded policy/evidence facts. AC5 remains unchecked: independent policy review and normal PR/currentCI/Copilot delivery plus resource cleanup remain pending. Task stays In Progress. All automated/release/manual/legal/privacy/distribution gates outside exact engineering timeout boundary unchanged.

Final committed-diff check correction: working-tree git diff --check passed, but git diff --check 702da796..HEAD reported decision-3:34 new blank line at EOF, generated by the Backlog decision-create serializer (already auto-committed before the working-tree check). Coordinator reviewed and authorized retaining this as a nonblocking generated-format residual, consistent with existing decision serialization; no direct .backlog edit or alternate tool used. Do not describe the committed base-to-head whitespace check as clean. Docs commit b6c8aee88e95870b3160fe12e0ebd45e26d4e9e2; task remains In Progress/AC5 unchecked pending independent review and PR gates.

2026-12-14 follow-up after reading the full independent APPROVE WITH NOTES review of400956bf: addressed M1/M2/L1 and L2 tracking in docs/CLI only. Evidence/readiness/TASK65.1.1 now require remaining iOSDefault/macOS/tvOS/visionOS lanes on exact frozen cf95ef4c9240292e8582f34dd28f48e41b7594dd from main61b0fbe515ca4e6b57628cb42cf29341ede3b028 then M1 25e6ba14dfd8d62ebbcc74afeb2b5f52a01808ec then M5 a4b0b5ba31bf5a7c09450ee2fbd791916d229d01. Git parent readback confirms pins/order. No new checkout/test was created. Build/test code/resources/fixtures/plans drift invalidates existing figure eligibility and needs separately owner-authorized fresh figure qualification, no silent rerun; metadata-only docs/Backlog may differ after recorded all-build/test-input byte identity verification, not blanket SHA-change invalidation. Policy branch adds no frozen-code changes. AGENTS requires every deferredID/count/lane and aggregate coverage/history comparison in65/65.1 with unavailable baseline explicit; material/systemic increase or zero completed audits escalates to owner before merge without numeric waiver/new-name-only blocker. Existing2timeouts/46passing methods,rawFailed/xbuild65 remain eligible pending4lanes, not individual completed-audit counts/full coverage or causal fix. Enumerated exact3iPhone source skip names/conditions and authoritative source/results; macUI-target/defaultfigure/title exclusions distinct, no implicit iPad coverage. Historical65.1.1AC2 unchanged/unchecked; future fulfillment must cite decision-3 and real reconciled failed/deferred evidence. Accepted ownerdecision remains narrow, no releasegate clearance. No executable/test/helper/plan/workflow changes, Apple/Nodefullrun/remote/release actions. Links/doctor/workingdiff passed; pre-existing CLIdecisionEOF warning retained. AC5 stays unchecked pending review of fixes/PR/currentCI/Copilot.

Coordinator accepts final independent APPROVE WITH NOTES on3b658a6facc12fdf44f2858dcf361aec96c9c6cc, all4full/2incrementaldiffpages pluslog/decision/pinpagesread; no high/medium policydefects. Lowclarificationbeforependinglanes: byte-identity validation coversapps/packages/content/fixtures/scripts/includingquietrunner, project.yml/generated.xcodeproj/testplans, Package.resolved/pnpm-lock andotherbuild/testinputs; excludeonlyplainREADME/AGENTS/docs/.backlogpolicyorprogressmetadata afterconfirmingnotcompiled. Checkfrozencheckoutcf95 andactualmergedmainagainbeforecodePRmerge, includingtoolchain/runtimeversions. iOSfigure runtime27.2/24B8117 pinned, otherplatformruntime differencesrecorded. Material/systemicincrease/zero completedauditcoverage or inabilitytojudgeaggregatecoverage escalatesownerbeforedisposition, no hiddenautomaticmasswaiver. Existing48completefiguremetadata had46passes/2exactCode56onlyfailures, ancillarystartupduplicateclass/post-rundiagnosticswarningsreviewednotactualcrashes. No fullplatform executedbythispolicytask, no sourcePRqualifiedyet. No source/audit/test/helper/plan/classifier/retry/skip/exceptionschanged; releasegatesuncleared.

Coordinator human review for Copilot1484 unavailable-local-artifact note: independently opened complete public48summary/fullrecords/reconciliation and BOTH failedtestdetail trees;48expected/observed46PASS2FAIL0SKIP0expected, one runeverycase, exactly2summaryfailures and eachdetailTestCaseRunfailure exactauditdomainCode56timeout/helperline344. No other failureentry/crashmessage/missingresult; publiclogcrash-specificmarker census0, duplicateAppleAXclass/post-rundiagnosticwarningsreviewedancillarywithcausallimits. Existingfigurelane DEFERREDTIMEOUT engineeringonly, rawFailed/xbuild65unchanged, notfullqualification/release. Directownerapproval incurrentconversation is recordeddecision3; no privatecorrespondence claimed. Existingpassingfigure/Ohmsmethods includenormalunchangedauditcalls, notzeroobservedcoverage, but fullcountindividualauditcompletionsnotinferredfrommethodcounts; systematicloss/doubt escalation remains. Fourfullplatformlanes stillpendingEXACTcf95source, nofigure rerun. Internal4full/2incrementalpagepolicyreviewapproved/nohighmedium, currentCI/Copilotno openissues. AC5supportedbyreviewandPRdelivery, normalfinalmetadataCI/merge next.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Implemented owner-approved engineering-only Code56timeout disposition in documentation and accepteddecision3, no executable/test/audit/helper/plan changes. Strict completeexpectedtest/allfailure reconciliation, rawfailurestatuseskept, actualfinding/otherregression/incompleteevidenceblocking, systemicsetvisibility/escalation andexactfrozen-sourcebinding explicit. Current48figure46pass2timeout evidence DEFERRED engineeringonly;4fullsuitesremainrequiredbeforecodemerge. RC/legal/privacy/distribution/manualwaiversunchanged; no retry/skip/exception/deletion/upload/deploy. Internalreviewapprovedall4full/2incrementalpages;docslinks/doctor/readbackspass, CLIdecisionEOFwarningdisclosed. PR1484currentCI/Copilotnoissues andcoordinatorverifiedpubliclocalfailuremetadata. SourcePRsnotyetqualified; taskworktreecleanupaftermerge.
<!-- SECTION:FINAL_SUMMARY:END -->
