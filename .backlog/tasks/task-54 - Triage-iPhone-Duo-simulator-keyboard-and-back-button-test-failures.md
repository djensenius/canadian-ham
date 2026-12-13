---
id: TASK-54
title: Triage iPhone Duo simulator keyboard and back-button test failures
status: In Progress
assignee:
  - '@coordinator'
created_date: '2026-10-18T01:53:00Z'
updated_date: '2026-12-13T05:35:51Z'
labels:
  - apple
  - owner-waived
milestone: m-2
dependencies: []
ordinal: 133000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
TASK-15 part 1 found four iPhone Duo simulator failures that also reproduce on origin/main with the iOS 27.1 Duo runtime: calculator hardware-keyboard events do not reach the focusable/onKeyPress calculator path, and system NavigationBar back buttons are not exposed to XCTest after pushed destinations even though destination content appears. The simulator has no fold controls and only the Duo device type for iOS 27.1 on this host. The iOS 27.2 re-run reproduced the same four failures on the Duo device type only. Owner decision 2026-12-13 (decision-1): the real-hardware confirmation was waived (not performed), so the remaining work is to classify or fix these automated failures from simulator evidence without weakening tests.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Re-run CanadianHamExamToolsUITests/testCalculatorAutoFocusesHardwareKeyboardOnOpen, testCalculatorKeyboardInputIsFocusScoped, testCalculatorValueResetsForNewMockExam and testHintToolLadderAndLessonLink on a real iPhone Duo or newer iOS 27.1+ simulator and record per-test results
- [x] #2 Real iPhone Duo hardware checks (VoiceOver/Accessibility Inspector back-affordance label, unfolded layouts and fold/unfold state, hinge-peek angle band, 0.7 s dwell, quick-unfold non-peek, hardware run of the four tests) were NOT performed and are waived by the owner as accepted risk on 2026-12-13 (decision-1); no hardware result is claimed
- [ ] #3 Each of the four failing Duo-simulator tests (iOS 27.1 and 27.2; same tests pass on iPhone 18 Pro and iPad Air) is classified with evidence: product code is fixed without weakening, skipping or retrying the tests, or a simulator-only limitation is documented and the TASK-15 tests stay unchanged
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Verify host: DEVELOPER_DIR Xcode 27.2, simulator device types iPhone-Duo and iPhone-18-Pro, runtimes iOS-27-2-iPhone19-4 (special) and iOS-27-2 (general). Do not touch the unrelated booted iPad simulator; XBUILD_KEEP_SIMS=1.
2. Create a standalone XcodeGen app + UI-test project in a fresh owned directory under /private/tmp (outside the checkout; no CanadianHam code, question bank, network, secrets, or provisioning). Three UI-test methods only: (a) SwiftUI sheet focusable/onKeyPress; (b) UIKit UIView responder with didMoveToWindow/async becomeFirstResponder and pressesBegan counters; (c) ordinary NavigationStack default back inventory and root return. Non-focus-stealing diagnostics; app.typeKey only after ready; no test-side focus forcing.
3. Before the first xbuild invocation, verify source with swiftc -typecheck against the iphonesimulator SDK and generate/lint the project. No xbuild build/test dry run.
4. Run exactly one xbuild test invocation on a fresh owned iPhone 18 Pro (iOS 27.2 general) control. If the control is invalid or fails for compile/environment/tool reasons, STOP; no Duo run, no automatic retry. Then shut down and delete the owned control, create an owned iPhone Duo on the iPhone19-4 27.2 runtime and run the same source/DerivedData once with xbuild. Capture app binary hashes, xcresult bundles and per-test results.
5. Classify only from the evidence; no product, test, audit, or helper changes; no rerun of the existing four tests. Archive reproducible probe source as non-target diagnostic files, record the evidence in docs, add Backlog notes through the CLI, run link/diff/test-guard checks only, commit. No push/PR/merge.
6. Leave TASK-54 In Progress unless all four cases are defensibly classified.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Review follow-up 2026-10-18: TASK-54 depends on TASK-15 part 1 / PR #286 for the Duo simulator classification and unfolded-layout hooks; it does not need part 2 hinge-peek work except insofar as Backlog cannot express a dependency on part 1 only.

From the #286 final review: (R2) record the safe-area width actually measured in unfolded landscape on hardware; the 800 pt rule uses the safe-area size, not the full window. (R3) check for a one-frame compact→split flash at launch on an unfolded Duo, since the first frame lays out before the size is measured.

TASK-60 (2026-10-19): the Duo unfolded layout is now driven by system size classes, not point widths. On real hardware, record for the unfolded Duo in portrait and in landscape: (1) the horizontal and vertical size class reported; (2) the resulting layout (compact sheet vs split view plus exam-tools inspector; phone + regular horizontal + non-compact vertical gives split); (3) that fold/unfold keeps the question, selected answer and calculator value; (4) the calculator panel scrolls with keys of at least 44 pt in the inspector.

TASK-60 review follow-up (2026-10-19): because real unfolded Duo size-class reporting is now the source of truth, either hardware outcome can require follow-up. If unfolded portrait reports regular horizontal size class, verify whether split view plus inspector leaves a usable narrow exam column or create a product follow-up. If unfolded landscape reports compact horizontal size class, verify whether losing the inspector is acceptable or create a product follow-up.

Coordinator 2026-11-03 (TASK-83 tracking pass): removed the TASK-15 dependency. TASK-54 needs only the merged TASK-15 part 1 (PR #286), while TASK-15 waits on this task's hardware evidence, so the dependency made both tasks wait on each other. Labelled owner-gate: the criteria need a real iPhone Duo.

Correction (coordinator 2026-11-03): AC#5-7 test the hinge peek from TASK-15 part 2 (PR #292), not only part 1 (PR #286). Both merged on 2026-10-18, so removing the dependency still holds.

TASK-87 2026-11-03: owner steps and evidence format for this task are indexed in docs/release/owner-gates.md (Sitting 4: iPhone Duo; AC#1-#7 steps and expected results). The guide restates and links these criteria without changing them.

Coordinator 2026-11-03: re-running the four AC #1 UI tests on the iPhone Duo simulator with the newer iOS 27.2 runtime (iPhone19-4 build 24B91016s) on branch task-54-duo-simulator-rerun; real-device AC #2 and #4-#7 stay owner-gated.

Coordinator 2026-11-03, AC #1 re-run on iOS 27.2 (branch task-54-duo-simulator-rerun at ae1449ad, Xcode at /Applications/Xcode.app, 4 tests via -only-testing, CODE_SIGNING_ALLOWED=NO):

iPhone Duo simulator, iOS 27.2 (iPhone19-4 runtime, build 24B91016s, device 14905026-EB42-4DB6-92FC-99A5FDA8D31D, window 466x678 pt): 4 of 4 failed, the same assertions as on 27.1.
- testCalculatorAutoFocusesHardwareKeyboardOnOpen: failed (35.5 s), CanadianHamExamToolsUITests.swift:1209, display "0" not "7" (keyboard input not focused on open).
- testCalculatorKeyboardInputIsFocusScoped: failed (21.1 s), :1224, display "2" not "23" (typed digit lost after tapping a key).
- testCalculatorValueResetsForNewMockExam: failed (30.7 s), :1576, display "0" not "7".
- testHintToolLadderAndLessonLink: failed (33.1 s), :1083, "returning from hint lesson link: expected a navigation back button".

Controls on the same build and the general iOS 27.2 runtime: 4 of 4 passed on iPhone 18 Pro (B32EC321-F20B-4C33-8708-31A9DE6C740C; 23.5 s, 61.7 s, 37.3 s, 34.9 s) and 4 of 4 passed on iPad Air 11-inch (M4) (C62A4C46-3CBF-4AD0-8493-67308CAFBC91; 22.8 s, 37.7 s, 41.3 s, 33.5 s). So the failures are specific to the Duo device type in the simulator, on both 27.1 and 27.2, and are not caused by the regular-width layout (the iPad passes).

Back-button observation from the Duo failure UI hierarchy: the lesson reader's system back control is exposed to XCTest as Button identifier 'BackButton' with no label, at {{399, 179}, {38, 38}} under the Toolbar element, not as a descendant of the NavigationBar (identifier 'Module 3'). tapNavigationBack queries navigationBars.firstMatch.buttons, so it finds nothing. For AC #2 on hardware, check whether VoiceOver reads this back control with a label (the simulator exposes none) and where it sits on screen.

The calculator failures have no hierarchy attachments (only synthesized events): typed hardware-keyboard keys do not reach the calculator display on the Duo simulator only.

AC #1 is done (per-test results recorded on a newer iOS 27.1+ simulator). AC #3 still needs real hardware: if these reproduce on a real iPhone Duo, fix product code without weakening the tests; if not, document the simulator limitation. Tests are unchanged. ACs #2 and #4-#7 remain owner-gated on real hardware.

TASK-102 2026-12-13 (decision-1): hardware items WAIVED, automated failures NOT waived. The owner waived the real iPhone Duo checks (original AC #2 back-affordance VoiceOver label, #4 unfolded layouts and fold/unfold state, #5 hinge-peek angle band, #6 dwell, #7 quick-unfold non-peek); they were not performed, were never checked, and no hardware result exists. Original AC #3 (if the failures reproduce on real hardware, fix product code; otherwise document the simulator limitation) could not be evaluated without hardware and is reworded as an engineering triage criterion: the four simulator test failures recorded above (iOS 27.1 and 27.2, Duo device type only; the same tests pass on iPhone 18 Pro and iPad Air 11-inch) stay open and must be classified or fixed without weakening, skipping or retrying tests or adding a simulator workaround. Retitled and moved to the Engineering complete milestone; assignee unchanged. TASK-63 still depends on this task.

TASK-102 review fix 2026-12-13: AC renumbering map: old #1 -> #1; old #2 and #4-#7 (hardware) -> #2 (waiver, not performed); old #3 -> #3 (now simulator-failure triage). Earlier notes and docs/release/owner-gates.md saying "AC #2-#7 owner-gated" use the old numbers. See docs/release/readiness.md.

Worker 2026-12-13 (branch task-54-duo-input-isolation, base e01efede): standalone Duo-vs-control isolation probe run. Evidence and per-test results: docs/testing/task-54-duo-input-isolation.md and docs/evidence/task-54/. Probe = tiny app + UI-test bundle outside the repo (no CanadianHam code); 3 methods (SwiftUI sheet focusable/onKeyPress, UIKit responder with didMoveToWindow/async becomeFirstResponder/pressesBegan, default NavigationStack back inventory). One xbuild test invocation each, same sources and identical app/runner binary hashes.
Control iPhone 18 Pro, general iOS 27.2 (24B8117), D9930D82-5037-4B2C-9521-4497D816ECF6: 3/3 passed (nav 17.530 s, SwiftUI 16.221 s, UIKit 14.272 s); app received the key (pressCount=1, keyCode 36) and default back sat under NavigationBar.
Duo, iOS 27.2 iPhone19-4 runtime (24B91016s), 76525C17-9738-45BC-9FF9-C5835BD087DF: 0/3 passed, 5 assertion failures recorded as data (nav 13.608 s, SwiftUI 19.499 s, UIKit 15.930 s). Focus reported true and becomeFirstResponder()=true, window attached, app active, yet pressCount=0 in both SwiftUI onKeyPress and UIKit pressesBegan after app.typeKey. Back item: navigationBars.buttons=0; unlabeled BackButton at {{399,179},{38,38}} under Toolbar (same as the lesson reader), tapping it returned to root.
Classification (medium-high confidence, limits in the doc): the keyboard and back failures reproduce in an independent minimal app, so they are observed Duo-simulator/XCTest limitations, not CanadianHam product defects; no product fix indicated; not hardware evidence. Caveat: control and Duo ran different 27.2 runtime builds, so device type vs runtime build is not separable. The four existing tests were not rerun or changed. AC #3 left unchecked and the task In Progress pending coordinator review. Owned simulators deleted; probe dir and xcresults kept at /private/tmp/task54-isolation.SGCGcv.

Precision correction 2026-12-13 (after review of the isolation probe; docs/testing/task-54-duo-input-isolation.md updated, no new runs): (1) only testCalculatorAutoFocusesHardwareKeyboardOnOpen sends the key via app.typeKey like the probe; testCalculatorKeyboardInputIsFocusScoped and testCalculatorValueResetsForNewMockExam use calculator-element typeKey (typeCalculatorKeys), so a shared key-delivery cause for those two is an inference, not a direct reproduction, and the reset test never reached its reset step. (2) Confound: on the Duo the probe sheet was a popover-style card {{8,8},{450,670}} behind a PopoverDismissRegion, on the iPhone 18 Pro control a normal page sheet; what was measured is that no synthesized key reached this presented sheet under this runtime, not that no app receives input anywhere on the Duo simulator. (3) Same binary but different 27.2 runtime builds (24B8117 vs 24B91016s), so device type and runtime build are not separable. (4) Reproducing without CanadianHam code shows app code is not required for the failure; it does not prove the app has no bug, and it does not establish simulator-only (hardware waived, not performed). (5) Back-button exposure (navigationBars empty, unlabeled BackButton under Toolbar) and function (tap returned to root) remain separate results. AC #3 stays unchecked, task In Progress; no criterion was rewritten. Original four failures unaltered; assignee returned to @coordinator.

Correction 2026-12-13 (Copilot review of PR #1461, accepted): the probe's app state, window-attachment and first-responder values are stored values sampled before the key was sent (app state once at 300 ms; focus at the request and a 0.7 s settle; one successful focus request per probe), not at key delivery, and the key window was never observed. The earlier statement that an activation or window-attachment lifecycle problem is not what the Duo run shows is withdrawn: such a cause is NOT ruled out. The shipped calculator already has a didMoveToWindow hook with async becomeFirstResponder; that is a source fact, not proof it works at keypress. No new evidence was added and no lifecycle conclusion is drawn either way. The other precision notes stand (element-targeted typeKey inference, popover-card presentation confound, different 27.2 runtime builds, independence from app code is not proof of simulator-only or of no app bug, hardware waived, back exposure vs function separate). AC #3 unchecked, task In Progress.

Coordinator accepts independent APPROVE WITH NOTES on75dcefa0d46c6125a64bc660786c988c04cedade (all7 full-diff pages and incremental page). Copilot4902599258 is corrected: the values are sampled/stored before delivery, not continuous or at-event observations; key-window status was not measured. SwiftUI records a FocusState assignment/readback, whereas UIKit reports becomeFirstResponder returned true; neither establishes delivery-time responder ownership. Last stored application-state sample is about300ms after appearance (the earlier onAppear value is overwritten). No activation/window lifecycle cause or product fix is ruled out. AC3 remains unchecked and task In Progress; no new Apple run or original-test change.
<!-- SECTION:NOTES:END -->
