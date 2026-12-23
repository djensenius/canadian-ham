---
id: TASK-112
title: Qualify the reviewed B001 and B005 hint batch once
status: In Progress
assignee:
  - '@coordinator'
created_date: '2026-12-15T00:22:44Z'
updated_date: '2026-12-23T04:23:39Z'
field_updated_at:
  status: '2026-12-22T21:56:16.701Z'
  assignee: '2026-12-22T21:56:16.701Z'
  content: '2026-12-23T04:23:39.655Z'
labels: []
milestone: m-2
dependencies: []
decisions:
  - decision-4
priority: high
type: task
ordinal: 215000
workflow_history:
  - at: '2026-12-22T21:56:16Z'
    from: To Do
    status: In Progress
  - at: '2026-12-22T21:59:43Z'
    checked: {ac: [1]}
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
After independent review and exact-head CI/Copilot for B001 PR1490 and the B005 hint PR, freeze current main plus B001 then B005 pins. Run required iOS Default, macOS units, tvOS and visionOS suites once each in one serialized merge batch using xbuild, complete public per-test reconciliation and the existing engineering-only audit-timeout policy. No watch/figure/title plan is required for verified hint-only target membership. Old lesson qualification is history, not reusable evidence for changed hints. Held1472 rationale edits and blocked1434 stay excluded. This is engineering qualification, not RC or release authorization.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Final exact main/B001/B005 full commit pins and resulting train/tree/input manifests are frozen and independently reviewed after content CI/Copilot gates; official bank, explanations, lessons and held1472/blocked1434 inputs remain unchanged.
- [ ] #2 Each required full platform lane executes at most once serially through xbuild on verified installed runtimes and explicit owned destinations, with raw command/exit/log/xcresult/runtime and every expected unique per-test outcome/detail reconciled. No automatic retries, new skips/exceptions, audit narrowing or hidden setup failures.
- [ ] #3 Manual result review preserves every raw failure and permits only fully evidenced exact accessibilityAudit Code=-56 timeouts as engineering DEFERRED TIMEOUT under decision3; actual findings, other failures, missing results or material/systemic coverage concerns block or escalate. History and unavailable controlled baseline are recorded; no pass/fix/RC/release claim is inferred.
- [ ] #4 Independent evidence review, current exact-head CI/Copilot and landed-source input identity are verified before ordered engineering merges; per-test results are recorded in notes/PRs. Only completed owned resources are cleaned, with required logs/bundles/images/symbols and recovery state retained. No uploads/deployment or release workflows.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Confirm exact B001 and B005 head reviews and green required CI; reuse applicable host evidence and keep held rationale/draft and maintenance work outside the batch. 2. Freeze and independently verify main plus B001 then B005 pins; use one owned destination per required platform and the unchanged test selection. Run UI tests only now, at final pre-merge readiness. 3. Reconcile each lane once against public per-test evidence under decision-3; stop on real failures or unresolved coverage. Report raw outcomes, merge approved pins in order and run required main checks; release is a separate gate.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
B001 #1490 at f6b595f397b6c8b09fc92f1f8feaadc4738920b1 has green CI, completed exact-head Copilot review and no review threads. B005 #1496 at 56cd8ed3197cddf80b95ed005bb8d3028cc502c3 received independent APPROVE WITH NOTES and is awaiting remote CI/Copilot. No frozen train or UI tests yet. Three existing French spaces before question marks are deferred noncritical polish, recorded in #1496.

Exact frozen pins: main e1d81ca6d8cd1fd55de01fa1552e8e10dd38e5fb; #1490 f6b595f397b6c8b09fc92f1f8feaadc4738920b1; #1496 56cd8ed3197cddf80b95ed005bb8d3028cc502c3. Required CI and exact-head Copilot green/no findings on both PRs. Frozen train ac6fd62c45da08804a689acc493cd60c96cf2c6c/tree 90bcee37bfd8422752943029e735f45a98ae2472, clean worktree. Independent approval with notes e86d1ca9 verified all five pages of combined scope, parent order, resource membership and unchanged required test selection; coordinator verified tree ID, clean status and GitHub checks/reviews. Final iOS Default lane next; no watch/figure/title-plan or early UI reruns.

macOS lane pending safe execution environment (TASK-110 / #1485): source review confirmed the unchanged app-hosted unit scheme starts the regular progress service; in-memory services in tests do not redirect app startup. No supported isolation on the current developer account was found. Do not use reset flags or access real progress. Run the identical frozen candidate, selection and signing only in an authorized isolated macOS environment; no data loss observed, no store inspected. Independent simulator work remains in scope and serial.

iOS Default executed once on frozen ac6fd62c with iOS 27.3: raw xbuild exit 0, XCTest Passed 425/428 with the same 3 documented iPhone skips, zero failures/timeout IDs. All 428 detail/log/results reconciled, 28 passing audit-bearing methods (lower bound); exact controlled iOS 27.3 baseline unavailable. Independent result review pending. Private artifacts under ~/task-112-ios-qualification-20261222T220319Z/ios; prior figure timeouts remain unresolved. During run, generated Backlog tool metadata changed AGENTS.md/.backlog/config.yml only after compilation; all remaining 3427 tracked files byte-identical. Restored only these generated files on the dedicated train to the frozen commit. Worker disclosed direct xcodebuild read-only discovery calls contrary to repo guidance, not used for build/tests; do not repeat. Mac remains blocked; next independent simulator lane tvOS.

Independent iOS evidence reviewer 15dcc730: APPROVE WITH NOTES / PASS, 428 expected and unique, 425 passed / three unchanged skips / no failures, diagnostics-collection warning post-execution with complete evidence. Reviewer confirmed only noncompiled AGENTS.md/.backlog/config.yml drift after compilation; both restored on train before tvOS handoff, not committed. Existing deferred figure history unaffected. No rerun.

tvOS full CanadianHamTV ran once on frozen ac6fd62c, tvOS 27.3: 26/26 passed (8 unit, 18 UI), no skips/failures/timeouts, raw xbuild exit 0, six unchanged audit-bearing methods passed. Private evidence ~/task-112-tvos-qualification-20261223T000812Z, independent review pending. Only external generated Backlog metadata changes occurred 37 seconds after xbuild finished, no test inputs drifted. Same two metadata files restored only in the dedicated train before visionOS.

Independent tvOS reviewer fb61ea3e confirmed PASS: 26/26 matching results/console/details, zero skips/failures/timeouts, six passing audit-bearing methods (16 call sites; no per-call success entries). tvOS post-run Backlog metadata drift did not alter compile/test inputs; restored from pin and verified clean before visionOS handoff, then the same generated metadata reappeared. Do not restore during active visionOS run; reconcile its pre/post manifests before accepting.

visionOS final CanadianHamVision full suite on ac6fd62c/visionOS 27.3 ran once, xbuild exit 0, 19/19 passed (6 unit, 13 UI), zero skips/failures/timeouts. Six audit-bearing methods passed; 18 unchanged call sites but no named passing per-audit entries. All 3429 tracked files pre/post identical. Pre-existing generated Backlog metadata diff vs pin was only AGENTS.md/.backlog/config.yml, zero build/test input drift. Evidence ~/task-112-visionos-qualification-20261223T002238Z; independent review pending. All three simulator lanes executed with zero raw failures, no reruns. macOS lane remains pending authorized clean environment; no merge or release.

Independent visionOS reviewer 52cb986f confirmed PASS, 19 unique expected/results/details/log cases, raw exit 0, no skips/failures/timeouts, frozen app/test inputs unchanged. Six passing audit-bearing tests exercise 18 call sites; public metadata does not show named per-audit success or prove which internal visual checks ran. Exported log-category pattern hits are false matches (audit test names, Backlight XPC, AppIntents metadata messages), not timeouts/build errors/test skips. Simulator totals independently reviewed: 473 selected, 470 passed, 3 documented iPhone skips, zero fails and zero deferred IDs; no rerun. Task remains In Progress: macOS hosted tests are not run, no merge or release until gates clear.

Owner clarified that the hosted macOS run is not required for this hint-only beta merge and should not block delivery. Preserve the actual lane state as NOT RUN. Record and review the engineering-policy change separately before merging the content; CI, Copilot, data safety and release authorization remain unchanged.

Policy proposal 2026-12-22 (decision-4): recorded accepted owner decision-4 and proposed narrow AGENTS.md testing-policy update in this branch for normal review/PR/CI/Copilot approval. After policy adoption, content-only beta slices (including this hint-only batch) do not require the macOS hosted unit lane for engineering merge solely due to shared content resources; macOS hosted unit status stays honestly NOT RUN (never passed or DEFERRED TIMEOUT) with no access to the ordinary progress store (TASK-110). Required macOS checks for native code/test/config affecting macOS, all non-Mac required suites (iOS Default/tvOS/visionOS simulator totals unchanged: 473 selected, 470 passed, 3 documented iPhone skips, 0 failures), CI/Copilot gates, decision-3, and release-candidate/release/upload policies remain unchanged. AC #2-#4 remain unchecked and task stays In Progress pending policy review/PR adoption and merge gates.
<!-- SECTION:NOTES:END -->
