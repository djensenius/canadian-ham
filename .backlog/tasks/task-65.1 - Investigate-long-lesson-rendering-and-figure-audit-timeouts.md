---
id: TASK-65.1
title: Investigate long lesson rendering and figure audit timeouts
status: In Progress
assignee:
  - '@worker'
created_date: '2026-12-12T14:20:29Z'
updated_date: '2026-12-13T04:16:37Z'
labels:
  - apple
  - accessibility
milestone: m-2
dependencies: []
references:
  - docs/testing/task-65-flakes.md
  - https://github.com/djensenius/canadian-ham/issues/1257
  - https://github.com/djensenius/canadian-ham/pull/1282
  - https://github.com/djensenius/canadian-ham/pull/1286
parent_task_id: TASK-65
priority: high
type: bug
ordinal: 203000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner selected option 2: investigate long-lesson rendering before considering a Code=-56 audit retry. Existing M1 and M5 figure audits timed out once then passed in isolation; prior whole-application accessibility counts were 331 and 286 descendants with no duplicated figure controls. Eager lesson rendering is a hypothesis, not a proven cause. Preserve all original failures and do not weaken or retry audits.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Characterize current rendering and accessibility/navigation behavior using bounded, reproducible measurements on representative long lessons, distinguishing observed cost from an unproven timeout cause.
- [ ] #2 Evaluate any proposed lazy-rendering approach against VoiceOver accessibility, offscreen navigation and anchors, figure text equivalents and state preservation; do not make a change without focused evidence that these behaviors are preserved.
- [ ] #3 Record actual checks, findings, failed attempts, limitations, and a defensible decision on the next step; retain all existing audits, assertions and exception rules unchanged.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Map existing rendering, state, anchors and accessibility before choosing an experiment. 2. Compare representative lesson behavior and bounded structural measurements, including a candidate lazy container only if safely testable without weakening existing audits. 3. Record per-test evidence, limitations and a recommendation, preserving the original timeout failures.

Enable explicit owned simulator UUID selection in the quiet figure runner, preserving its default and quiet gate; verify the runner with fake xbuild tests before collecting any non-audit profile.

Pre-entry Time Profiler measurement (coordinator-authorized, one attempt): add temporary opt-in non-audit UI-test method testTask651ProfileM5L00505 (launch Learn, readiness marker, wait for host attach-confirmation gate file, navigate Learn > Open module (M5) > L-005-05, scroll to figure, no audit); host watcher finds app PID via ps on the owned simulator UDID, verifies installed app/framework UUIDs against dSYMs, records xctrace Time Profiler --device <owned UDID> --attach <pid> --notify-tracing-started and writes the gate file only after the start notification. Run once through scripts/run-figure-plan-quiet.sh (--wait-timeout 900, --simulator-id, XBUILD_KEEP_SIMS=1, isolated derivedDataPath + dwarf-with-dsym). Revert the diagnostic method afterwards; keep docs + Backlog net diff; offline analysis separates parse/render/navigation/scroll windows. No audits, retries or fallback.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Owner selected option 2 on 2026-12-12: investigate long-lesson rendering first. No Code=-56 retries, weakened accessibility audits, skips or new exceptions are authorized.

Investigation on source 5cb57af7ffd83ffeccba9c79ef3a0477f050d4a2 retained the owner-approved eager reader, existing tests and all audits unchanged. Original M1/M5 figure runs had Code=-56 after 207.002/236.981 s whole method, then isolated passes at 226.006/226.017 s; failure followed the last logged geometry query by about 15 s, not a precisely measured audit duration. Max sampled one-minute host load was 319.27/122.99, with M5 samples about 7–9 near failure; neither load nor eager rendering was proven causal. Prior TASK-79 lazy prototype reduced top-of-lesson accessibility trees about fivefold but produced real Dynamic Type/contrast findings and height shifts; its app-side mitigations failed. Retain the existing eager reader.

Optimized host probe uses actual content-swift parser/anchor sources and six current lesson bodies, three warmups and 15 iterations. Across 8,133–30,765 bytes and 30–126 blocks, follow-up median parse was 2.11–6.47 ms and anchor derivation 0.54–1.70 ms; host-only, not SwiftUI body frequency, layout, simulator or audit timings. Initial compile missed Models.swift and failed; adding the existing source corrected it. Reproducible harness, toolchain and results retained under session files/task-65.1/.

One non-audit iPhone 17 Pro deep-link navigation test passed 53.981 s, while the SwiftUI xctrace template failed exit 2: Hitches unsupported; export failed exit 10. A single alternate Time Profiler with SwiftUI instrument ran the same non-audit test (pass 41.961 s); trace exited 0 but reported no SwiftUI data and exported zero update rows, not evidence of zero updates. CPU export contained 9,647 unsymbolicated samples; symbolication failed due to missing relevant dSYMs. Both exact commands, result bundles, traces, exports and errors are retained under session files/task-65.1/. No Code=-56 audits were repeated, no existing test/audit altered, no lazy implementation and no caching change made. Actual body-update frequency and audit CPU cost remain unmeasured; timeout cause remains unproven. Blocked: a valid SwiftUI update capture and matching simulator symbols are needed for further profiler-based causal analysis.

Offline trace-symbol salvage: Debug simulator build and installed-app executable, debug dylib and content-framework UUIDs match, and the framework debug map references both parser objects. However, the captured trace exposes no dyld-library-load table (xctrace export exit 10), so matching those local UUIDs to the recorded trace cannot be established. No dSYM was generated and no symbols or parser samples were attributed. The trace has 9,647 CPU samples, approximately 1,494 during the lesson visit; these are statistical samples, not invocation counts. No simulator, rebuild or audit was run; timeout cause and SwiftUI update frequency remain unknown.

Follow-up supersedes the earlier missing-symbol limitation for a NEW non-audit trace only: on source eb72a63412deff119d5d52b3690c8567f7a31e29, isolated derived data and DEBUG_INFORMATION_FORMAT=dwarf-with-dsym produced UUID-matched simulator app/framework symbols. xbuild build-for-testing succeeded; the existing iPhone 17 Pro testHintToolLadderAndLessonLink passed once in 45.585 s under Time Profiler. The trace exported 3,768 sample rows (31 without backtraces); in the 6.940 s L-006-03 lesson tap-to-back interval, 1,559 rows included 4 parser and 2 heading-anchor stacks with matching binary UUIDs. The six samples were consecutive near lesson entry. Samples are statistical, not invocation counts or exact durations; this is one non-audit visit, not an M1/M5 figure audit, and cannot establish SwiftUI body-update frequency or the timeout cause. Profiler reported one table without known input source; debugger lookup logged noURL. Initial counting script failed on 31 sentinel rows, was corrected and rerun. Commands, build/test result bundles, dSYMs, UUID verification, trace, export and count script are retained in session files/task-65.1/dsym-profile-20261212/. No audit retried and no source, test, lazy reader or exception changed. Further controlled profiling on representative long lessons is needed before proposing caching or making causal claims.

The original M1 and M5 result bundles were located and confirm Code=-56 in the existing figure audit helper. M1 XCTest activities give no audit start/duration or internal wait; M5 public xbuild timing brackets the error between the last logged query and teardown (approximately 15 s). Access to M5 runner/testmanagerd diagnostic logs was denied by organization content policy; no attempt was made to recover their contents elsewhere. These results do not identify a blocked call or stack. The existing structural test opens L-005-02 and L-007-01 at launch, before PID attachment is guaranteed; no unchanged non-audit test was found that navigates to either later. Local tool help does not establish that an Instruments-launched process can be adopted by the unchanged XCTest launch. No additional Apple test or trace ran. Retain the eager reader and unchanged audits. Blocked: representative live profiling needs a quiet host and a verified pre-entry capture method; do not interpret missing samples as no rendering cost or repeat an audit to pass a merge gate.

2026-12-13 bounded structural profiling: Blocked by the quiet-host gate, not by a test failure. On source b4604bd909ffaba7fed84d943f024afeb3cf8317 the selected unchanged non-audit test was testLessonFigureTextEquivalentsStartCollapsedAndExposeEachRowOnce (L-005-02 and L-007-01). The single runner invocation began 2026-12-12 22:30:00 UTC with five-minute load 212.77 on 10 CPUs; its unchanged threshold was 15 and default timeout 7200 seconds. At 2026-12-13 00:30:00 UTC it timed out at load 239.27: figure-plan-quiet: timed out after 7200s waiting for a quiet host; xbuild was NOT run. Runner/helper exit 1; test not run, no per-test result, no derived data, no dSYM UUID comparison, no profiler attach, no traces, and no audit or Code=-56 retry. Startup parsing and late-phase sampling remain unmeasured. The one freshly created iOS 27.2 iPhone 17 Pro simulator B927EAB8-C3F1-4825-962B-93CA03A0A060 remained Shutdown; after the runner finished its name/runtime/state were verified and only that UUID was deleted, with absence verified. Session-only helper and empty quiet output directory: /Users/david/.copilot/session-state/47073ab4-5c54-4bbe-a6e3-7a55c13225f1/files/task-65.1/structural-profile-20261212-1727/. Helper py_compile and lesson identity regex passed; git diff --check passed before this note. No app, test, audit, or exception changes. Follow-up requires a genuinely quiet host and coordinated authorization; no retry was attempted.

2026-12-13 pre-entry Time Profiler attempt (coordinator-authorized, ONE xbuild, ONE recording budget): INVALID, no trace, nothing measured. Baseline 217a3aa0bbb8fdea4cab6d26ab4b63195a684983; temporary non-audit method testTask651ProfileM5L00505 added in ead2053b963ee0bd040d6a1969e2006df60c3bc6 and reverted (net apps/ diff empty; method kept as docs/testing/task-65-1-preentry-profile/diagnostic-test-method.swift.txt). Command: XBUILD_KEEP_SIMS=1 scripts/run-figure-plan-quiet.sh --wait-timeout 900 --simulator-id C866831B-5D48-4B25-9446-037D420A3761 --out /var/tmp/task-65.1-m5-profile-20261213/runner -derivedDataPath /var/tmp/task-65.1-m5-profile-20261213/DerivedData DEBUG_INFORMATION_FORMAT=dwarf-with-dsym -only-testing:CanadianHamUITests/CanadianHamLessonFiguresUITests/testTask651ProfileM5L00505 (iOS 27.2 iPhone 17 Pro, owned, deleted afterwards). Quiet gate passed at once (load 4.80/5.45/8.65, threshold 15 unchanged). xcodebuild exit 65, 1 test 1 failure: testTask651ProfileM5L00505 failed 254.047 s ('Profiler attach was not confirmed before lesson entry'), wall 407 s, one-minute load max 373.75 (maxima 373.75/140.21/66.23). Markers UTC: 04:07:48.384 test-start, 04:08:00.643 learn-landing-ready, 04:12:00.716 attach-gate-timeout; the lesson was never entered. Cause: my host watcher (docs/testing/task-65-1-preentry-profile/watch-and-record.py) had three first-use defects (ps filter ignored launch args; launchctl cross-check matched xctrunner; stub executable wrongly required a dSYM although debug dylib and content-framework UUIDs 03DB30BC-.../4868E6F5-... matched dSYMs). xctrace never started, so no attach, no trace, no parser/render/navigation/scroll sample windows. XCUIApplication has no public PID API (headers checked); PID came from ps/simctl launchctl on the owned simulator. No audits, Code=-56 retries, skips, exceptions, lazy reader or app changes; no denied logs accessed. Stub-dSYM correction is unrun; attach, start notification and SIGINT behaviour remain unproven. Timeout cause, M1 cost and audit internals remain unmeasured. Details: docs/testing/task-65-1-preentry-profile.md. Task stays In Progress; a further attempt needs new coordinator authorization.

Coordinator disposition 2026-12-13 after independent review APPROVE WITH NOTES on0f12f17aabebe10be296793e43967f918d7a759b (all netdiff and instrumentation/revert commit pages read): attempt INVALID, no trace, no lesson entry or characterization, task remains In Progress and all ACs unchecked. Watcher restarts after first-use harness defects were disclosed; they were a deviation from the requested stop-on-tool-failure discipline, not new application tests and not useful profiling evidence. No further attempt is authorized by this note. The temporary test was not inherently opt-in to the full figure-class plan despite its archived comment; it was fully reverted, and no full figure-plan invocation was made during its presence. Preserved watcher/test snippets are historical failed-attempt artifacts, not production or ready-to-rerun tooling; stale marker reuse, process cleanup and preflight must be addressed under a separately bounded plan before any future invocation. One diagnostic test failed254.047s, gate admitted quiet launch, no xctrace started. App/test/scripts netdiff unchanged. Original audit failures remain unresolved.
<!-- SECTION:NOTES:END -->
