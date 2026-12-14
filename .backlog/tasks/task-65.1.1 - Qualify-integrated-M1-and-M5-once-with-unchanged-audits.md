---
id: TASK-65.1.1
title: Qualify integrated M1 and M5 once with unchanged audits
status: In Progress
assignee:
  - '@coordinator'
created_date: '2026-12-14T12:38:38Z'
updated_date: '2026-12-14T19:53:26Z'
labels: []
milestone: m-2
dependencies: []
parent_task_id: TASK-65.1
priority: high
type: task
ordinal: 211000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner explicitly authorized one fresh automated qualification of the integrated M1/M5 branches, including previously timed-out figure tests, with unchanged audits and no automatic retries, skips or new exceptions. Freeze main plus PR1282/1286, review the combined integration, run affected-platform merge-batch suites and the required figure plan serially, and preserve all historic failures without assuming the new pass establishes their cause. This is engineering qualification, not RC/manual/legal acceptance, upload or deployment authorization.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The exact main and integrated PR1282/1286 source pins are frozen and reviewed together; existing main content/hint fixes are preserved, no source/audit/helper/test-plan narrowing or new exceptions/skips are introduced.
- [ ] #2 Affected-platform full suites and the complete required figure plan each execute at most once under the unchanged xbuild/quiet-host/owned-device rules, with every per-test outcome, actual command/runtime/source and result artifact reconciled; any failure stops the qualification without automatic retry.
- [x] #3 Existing failed runs remain preserved and no causal/audit-fix/hardware/manual/RC/legal/release claim is inferred from qualification; source fixes or reattempts require a separate explicit plan after failures.
- [ ] #4 Independent result review and current-head CI/Copilot gates are checked before any merge; completed owned simulators/worktrees are safely cleaned and required logs/symbols/evidence retained.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Scout target membership, combined source, current CI/review state and required full/test-plan coverage without changing source. 2. Stage exact main61b0fbe5 plus PR1282head25e6ba14 and PR1286heada4b0b5ba on a separate short-lived train; review every integration diff page and preserve main hint/body/anchor changes. 3. Run static/web/Darwin checks and one complete required figure plan via quiet-runner, then affected-platform full suites serially through xbuild; no other coordinator Apple lane during figure wait/run. 4. Reconcile all per-test results, stop at any failure, preserve original failures and no automatic retries/changes. 5. Independent evidence review, then final source/CI/Copilot checks before merging approved PRs in tested order, with owned-resource cleanup and no release action.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Owner authorization 2026-12-14 in current conversation: coordinator proposed one fresh automated qualification of integrated M1/M5, including previously timed-out figure tests, with unchanged audits/no automatic retries/no skips/no new exceptions, no manual testing/upload/deployment; owner replied Yes. This supersedes the no-new-run boundary ONLY for this specific one-pass qualification, not general retry helpers or waiver of failed findings. Previous original Code56 failures and partial counter evidence remain intact; currentmain61b0fbe5 code matchesdc3cfe78, only final evidence docs differ.

Owner-authorized one-pass qualification is FAILED/STOPPED, budget consumed. Frozen cf95ef4c9240292e8582f34dd28f48e41b7594dd main61b0fbe5+PR1282head25e6ba14 thenPR1286a4b0b5ba, clean/sourcehash3423files unchanged. Independent preparation source review APPROVE WITH NOTES, full16-page diff; exactheadCI/Copilot prerequisite verified by coordinator (redundant cancelledTestguard plus currentsuccess, no failedchecks; threadsresolved). Static/content/web17checks passed, web321tests/content253/Morse23/calculator127, Darwincontent-swift27XCTest passedfresh. Full unchanged CanadianHamLessonFigures via quietrunner once48unique=46PASS2FAIL0SKIP0expected; xbuild65. Failed testModule5LessonFiguresLightPart3NextLesson93.264428973s and testModule6LessonFiguresLightPart1NextLesson141.290890932s, both unchangedhelper line344 accessibilityAuditCode56 Auditfailedtocompleteintime. Firsttargets changedL00504, second unchangedL00602. HistoricM1Part1NextLesson/M5LightPart4 passedONLYthisrun, nothistoricalcause/fixclaim. Plan48expected/observedmissing0extra0duplicates0, eachpublicdetail1run; nofilter/retry/exception/skip/sourcechanges. iOSDefault/macOS/tvOS/visionOSNOTRUN afterfailure; Watch/TitleSweepsnotaffected/norequiredlane. No furtherattemptorfixauthorizedbythisnote; AC2/4remainunchecked/taskInProgress.

Actualfigurecommand: DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer XBUILD_KEEP_SIMS=1 XBUILD_TEST_WORKERS=1 bash scripts/run-figure-plan-quiet.sh --simulator-id1ED0EE96-4DB6-4CE5-95D6-A7E4EE043D19 --max-load-factor1.5 --wait-timeout1800 --out /Users/david/lesson-qualification-20261214-73Rk6J/figures -parallel-testing-worker-count1 -maximum-concurrent-test-simulator-destinations1 -derivedDataPath /Users/david/lesson-qualification-20261214-73Rk6J/apple-derived-data (spacing shown compactly in notes; exactargv in artifacts). No only-testing. RuntimeownediPhone17Pro general27.2/24B8117, quietadmitted360s five-min14.93<=15; totalfigurelane6502.748s, xbuildwall6143s, suite6040.215s. Load104samples max1min411.24 earlyfirsttest; failureslaterat~13:46/13:55UTC had1min~5.5-10.5, so earlyloadpeaknotcausalexplanation. Rawxcresult/log/all48pertestJSON/details/commands/hashmanifests/Darwinresults retainedprivate0700 /Users/david/lesson-qualification-20261214-73Rk6J. OneownedsimulatoralreadyShutdown; redundantshutdown405/149recorded, exactdelete0andbaseline/finaldelta0. Ancillarypost-runsimctldiagnosticswarningnotretried/nodeniedlogs. Resultreview REQUEST CHANGES becausefailedqualification/unrun4platforms, no sourcecorrectnessdefect/rootcausefound; no mergeclearance. Cleanup preservesresults/buildproducts/symbols/sourcehistory.

Completed frozenqualificationtrain checkout retired after clean/untracked/evidence/open-handle checks; cf95ef4c branchrefs retainedandverifiedfullGitbundle+ignoredSwiftPMstate recovery preservedprivately. Entirefailurexcresult/logs/48details/Darwinproducts/AppleDDandsymbolsremain /Users/david/lesson-qualification-20261214-73Rk6J. OwnedfigureUUID alreadydeleted/parentreverifiedabsent. Thiscleanupdoesnotchangefailed/unqualifiedstatus orauthorizeanyfurtherexecution; sourcePRworktreeskeepunmergedlessonwork.

Blocked: one-pass integrated M1/M5 qualification failed the full required figure plan (46PASS2Code56FAIL0SKIP), so 4fullplatform suites remain NOTRUN and sourcePRs have no mergeclearance. Ownerone-pass authorization consumed; no retry/fix/exception/skip/newlane authorized by this record. Independent TRACKINGONLYreview APPROVE WITH NOTES onc26dcd16, all1-page log/diff/showoutputs read; no high/medium recorddefects. The17-command prereqtotal INCLUDESDarwincontent-swift (not17plusDarwin), all17passed. Runtime27.2 is a disclosed deviation from documented27.0examples; no narrower testselection. AC1/3 checkedaspreparation/preservationfactsonly, AC2/4unchecked/taskInProgress. Localartifactpaths/owned simulatorIDs are nonsecret operatorprovenance consistent with existingrecords; no credentials/privatecorrespondence included. Cleanupnote addedlater is resource-only/frozenref preserved.

2026-12-14 dated supersession under TASK-109 accepted owner decision-3: original AC2/plan stop-on-any-failure applies to every noneligible failure; ONLY complete evidenced audit-domain Code=-56 timeouts may now be DEFERRED TIMEOUT for engineering. Original wording/criteria/check states and failed attempt above are preserved, not passed or rewritten. Existing frozen cf95ef4c9240292e8582f34dd28f48e41b7594dd figure plan is DEFERRED TIMEOUT for engineering only:48expected=48unique=46Passed+2Failed+0Skipped,xbuild65. Failed CanadianHamLessonFiguresUITests/testModule5LessonFiguresLightPart3NextLesson()93.264428973s and testModule6LessonFiguresLightPart1NextLesson()141.290890932s each have one run with exact com.apple.xcode.xctest.accessibilityAudit Code=-56 Audit failed to complete in time / matching NSLocalizedDescription, unchanged auditIgnoringOccludedLessonTextContrast(app:) line344. Public inventory/log/summary/all48detail statuses reconcile with no missing/extra/duplicates or other recorded test failure. No actual accessibility finding/assertion/crash is reported; negative evidence is limited to this run, not completed audit coverage/no-defect proof or cause/fix. Coordinator additionally reviewed log8547 duplicate UIAccessibilityLoaderWebShared WebCore/WebKit AX-bundle warning as ancillary, not observed crash/additional test failure; no harmlessness/causal inference. Known post-execution simctl diagnostics error72 leaves complete public results intact; future missing/truncated evidence blocks. Full raw metadata/xcresult/log/old reviews retained at /Users/david/lesson-qualification-20261214-73Rk6J; docs/testing/evidence.md records reassessment without modifying artifacts. Figure budget consumed:DO NOT REPEAT. Pending iOS CanadianHamDefault/macOS/tvOS/visionOS full lanes may PROCEED under decision-3 after policy review, once serially through xbuild with full reconciliation; still NOT RUN/BLOCKED for engineering completion until done. Watch/title sweeps not affected/required. Stop on any noneligible failure/incomplete data; no automatic retries/skips/exceptions. AC2/4 remain unchecked/In Progress; no source PR qualified/merged, all required lanes and independent result/current CI/Copilot review pending. PR1472 independent hold/1434 policy block unchanged; historical moving failures/data association unproven. No release/RC/accessibility-completion waiver or upload/deploy/Cloud/ASC/visibility/history authority.
<!-- SECTION:NOTES:END -->
