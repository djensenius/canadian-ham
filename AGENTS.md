# Agent instructions

## Coordinator rules (the Pi session in the root pane)
- You are the coordinator. Plan and delegate; do not edit source files yourself.
- Break work into small, independent tasks with clear acceptance criteria.
- Track all work in Backlog.md (see "Backlog.md task workflow" below); `tasks/PLAN.md` is only a
  pointer and legacy ID map. The GitHub Project is the live board, mirrored from Backlog.md by
  [`djensenius/backlog-sync`](https://github.com/djensenius/backlog-sync).
- At the start of each coordinator session, triage open GitHub issues labelled `inbox`: search first,
  create or update Backlog tasks from the task branch workflow below, and then remove the `inbox`
  label manually because this repository uses backlog-sync `inbox.mode: manual`.
- Use a `scout` subagent to investigate before assigning implementation.
- Use a `worker` subagent for implementation, one at a time. Before each worker, create a persistent
  task branch and worktree (`git worktree add ../<repo>-<task> -b <branch>`) and launch the worker
  with `cwd` set to that worktree. Do not use managed `worktree: true` runs here: they return a patch
  and delete their branch, which breaks branch review. Task status changes ride on the task branch,
  not on `main`. Each worker commits to its branch and reports the branch, full 40-character commit
  SHA, files, and checks run.
- After each worker finishes, start a `reviewer` on that branch/commit with the task spec. Require it
  to fetch every `review_git` output page. Only open a pull request on APPROVE or APPROVE WITH NOTES.
- Push the approved branch and open a pull request titled `task-N: Title` that names the Backlog task,
  lists checks run, and includes Apple `xbuild` per-test results in the PR body when Apple tests were
  run. Automatic Copilot code review and CI must pass before merge.
- Review-loop stopping rule: fix high-severity findings and re-request review. Medium or low findings,
  or ones that don't fit the project, are fixed or answered with reasoning and resolved. Findings about
  code the PR didn't change become follow-up Backlog tasks. Merge when the latest Copilot review has no
  unresolved high-severity findings and CI is green.
- Either the owner or the coordinator merges the pull request. After merging: update the main checkout,
  run the quick checks there (`pnpm typecheck`, `pnpm test`, and the checks for what merged; full Apple
  suites only if the merge combined Apple changes from more than one branch) before starting any
  dependent worker, then remove the task worktree with `git worktree remove`.

## Internal TestFlight builds
- Xcode Cloud is preferred: the owner connects/configures it and triggers builds from main
  (`docs/release/distribution.md`). Agents may prepare delivery and run local export-only checks, but must not
  automatically upload or trigger release workflows, including after merges. Merge or review approval and
  internal tester eligibility do not authorize uploads or workflow triggers; any agent-run upload needs separate
  explicit owner authorization and all existing gates. Agents do not trigger Xcode Cloud builds.
- Fastlane beta lanes default to App Store-eligible packaging without the official reference sheet;
  while upload gates remain, use `fastlane <platform> beta export_only:true` for local inspection.
  Fastlane uploads are only a temporary, separately authorized internal fallback: explicitly pass
  `distribution:false` to `fastlane ios beta`, `mac beta`, `appletvos beta` or `xros beta`.
  This legacy mode includes the official sheet under decision 2A. It is never an automatic post-merge step. Run the post-merge iOS/macOS checks first
  and use the main checkout. Fastlane build numbers are timestamps; Xcode Cloud uses incrementing integers.
  Under build-number option (b) in `docs/release/distribution.md#build-numbers`, from the merge that raises
  `MARKETING_VERSION` onward (including that merge), do not upload new-version Fastlane builds for iOS, tvOS
  or visionOS: they would block small Xcode Cloud numbers. The macOS fallback under option (c) is optional
  and still needs separate explicit owner authorization.
- Signing uses the dedicated build keychain described in `docs/release/testflight.md`; never ask for or handle the login keychain password.
- Internal testers only until task-1.7: no external groups, public links or App Store submission.
- App Store distribution builds and Xcode Cloud are owner-gated (`docs/release/distribution.md`). Agents may run
  `fastlane <platform> beta export_only:true` to check a distribution export, but never upload one
  and never create or edit Xcode Cloud workflows or App Store Connect settings. Distribution uploads wait for task-1.7
  and task-85, even for internal testers. Packaging eligibility grants no upload authorization; a beta
  command without `export_only:true` or explicit `distribution:false` fails closed.
  Only after those gates clear, the owner may configure the standard Xcode Cloud workflow with
  **TestFlight and App Store**, **Restrict Editing** on, and an internal-team-only TestFlight post-action.
- After every separately authorized Fastlane fallback upload, the coordinator updates that platform's line in
  `apps/apple/ci_scripts/build-number-floors` to the uploaded build number in a PR right after the upload, before the
  next Xcode Cloud archive. If Xcode Cloud uses one build-number sequence (option (a) in
  `docs/release/distribution.md#build-numbers`), the coordinator also asks the owner to raise Next Build Number above
  it. Fastlane is only a temporary fallback: stop Fastlane uploads for each platform once Xcode Cloud ships it (under
  option (b), for iOS, tvOS and visionOS from the version-bump merge). The Mac app may stay on the separately
  authorized Fastlane fallback under option (c).

## Build and test rules (all agents)
- Never call `xcodebuild` directly. Always use `xbuild` with the same arguments;
  it serializes builds across all agents and cleans up simulators.
- Prefer one simulator destination per run; do not boot extra simulators.
- If a build is waiting on the lock, wait. Do not kill other builds.

## Testing policy (all agents)
Test what changed, once, at the right level. Full Apple suites are slow (20-40 min per
platform) and share one build lock, so don't run them by reflex.
- **While iterating:** run only what you touched: the relevant web/package tests, Apple unit
  tests, and the specific UI test classes or methods with `-only-testing:` (one platform).
- **During review (internal reviewer and Copilot):** keep running only the relevant tests: the
  affected web/package tests and the specific Apple test classes or methods with
  `-only-testing:` for what each fix touches. No full suites during review rounds.
- **Once per merge batch, just before merge (owner decision 2026-10-14):** Apple PRs that are
  approved (internal review approved, all Copilot feedback addressed, targeted tests green) wait
  in a merge batch. The coordinator merges them, in order, onto a short-lived `train-<date>`
  branch from main and runs the full suite once for each platform any of them changed. If it
  passes, the PRs merge to main in the same order with no further suite runs. For a fully
  evidenced timeout-only failure, apply the engineering-only disposition below instead. Every
  other failure blocks and stops normal qualification: the coordinator finds the responsible PR
  with targeted tests, takes it out of the batch, and reruns only the failed platform's full suite
  under the existing authorization rules. Web-only and content-only PRs don't wait for a batch.
  Which platforms count as changed:
  - web or TS package changes: `pnpm typecheck`, `pnpm test`, plus the checks for what changed
    (`pnpm build:web` and the URL/CSP audit for web; `pnpm check:schemas` and `pnpm import:check`
    for content and schemas).
  - Apple code: decide by target membership in `apps/apple/project.yml`, not by folder. Run
    the suite of every platform whose target compiles a changed file or links a changed Swift
    package. iOS and macOS share the `CanadianHam` target; tvOS and visionOS also compile some
    files from `apps/apple/CanadianHam/` and link `packages/engine-swift` and
    `packages/morse-swift`, so changes there usually need their suites too. watchOS changes
    include the `CanadianHamWatch` app/test targets and any shared packages they link
    (`content-swift`, `engine-swift`, `morse-swift`); run the watch suite for those changes. Code only under
    `apps/apple/Platforms/<platform>/` or a platform's test target needs only that platform.
  - Lesson Markdown, hint or figure-directive changes: also run `swift test` in
    `packages/content-swift` on macOS. GitHub CI runs that package on Linux, but its Darwin-only
    renderer tests (`MarkdownLessonContentTests`: Try-it counts, hint anchors, figure directives) run
    only locally.
  - Swift package: `swift test` in the package (or its `xbuild` scheme), plus the suites of
    every app target that links it.
  - String catalogue or SwiftUI text: `pnpm check:apple-l10n` and
    `node scripts/check-apple-text-sources.ts`, plus the affected platforms.
  - Content-only beta slices (macOS hosted unit-lane exception, owner decision 2026-12-22,
    Backlog `decision-4`): for engineering merges only, when a content-only beta slice affects
    macOS solely through shared content resources bundled into `CanadianHam` (with no changes to
    native code, Apple tests, Swift packages, localization/SwiftUI text, or build/project
    configuration affecting macOS), the macOS hosted unit lane is not required; see the narrow
    engineering-only exception below.
- **No Apple suites** for web-only, docs-only or Backlog-only changes, and never rerun suites
  after a commit that only changes `.backlog/` or docs.
- **Fix rounds:** rerun only the failing or changed tests with `-only-testing:`; the single full
  run happens in the merge batch (above).
- **Lesson figure audits:** the per-lesson figure audits (`CanadianHamLessonFiguresUITests`
  and `CanadianHamPracticeUITests.testOhmsLawLessonFiguresAndAccessibilityLight`/`Dark`) run
  in their own test plan, only when figures, `content/figures/`, lesson Markdown with figure
  directives, the lesson reader, or the figure tests and their lesson audit/positioning helpers
  change (owner decision 2026-10-14 for the figure class; coordinator decision 2026-10-20 in
  task-33 added the two Ohm's law figure integration audits after audit timeouts). The default
  `CanadianHamDefault` plan excludes those tests. Run the figure plan **only** through
  `scripts/run-figure-plan-quiet.sh` (TASK-79; waits for low host load and records load/results).
  The coordinator starts no other Apple lanes while it runs, including its quiet-host wait.
  The gate cannot stop other projects that bypass `xbuild`; its max-load report reveals contention.
  Pass targeted selections/iterations as script arguments; use `--help` for load/timeout/output options.
- **Category-title sweeps:** the four `CanadianHamPracticeUITests.testCategoryTitles…` tests
  run in their own `CanadianHamTitleSweeps` plan, not `CanadianHamDefault`. Run this plan
  when category titles, category or module names in the string catalogue, or the layout of
  category cards, lists, headers or the sidebar change (TASK-52). Run the title-only plan with:
  `DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer xbuild -project apps/apple/CanadianHam.xcodeproj -scheme CanadianHam -testPlan CanadianHamTitleSweeps -destination 'platform=iOS Simulator,name=iPhone 17 Pro' test CODE_SIGNING_ALLOWED=NO`
- **Release candidate (task-1.6):** the full four-platform run with every accessibility audit
  (including the `CanadianHamLessonFigures` plan) and the `CanadianHamTitleSweeps` plan,
  plus the manual checks in `docs/release/release-checklist.md`.
- Record per-test results for the full runs you did in the task notes and PR body, and say
  which platforms you skipped and why.

### Engineering-only audit-timeout disposition (owner decision 2026-12-14)

Backlog `decision-3` (TASK-109) supersedes prior engineering stop/merge requirements **only**
for fully evidenced XCTest accessibility-audit timeouts. This is manual coordinator/reviewer
review of complete public results, not a classifier or a change to XCTest/CI outcomes.

- After a full required lane completes, reconcile **every selected expected case** against
  unique leaf results, summary counts/statuses, console/log results and per-test details. No
  missing, extra, duplicate, contradictory, truncated or unreported result is eligible. Account
  for every skip against the unchanged selection and existing documented skips; no new or
  unexplained skip is permitted. The three existing iPhone source skips are in
  `CanadianHamExamToolsUITests`: `testCaptureCalculatorEvidenceScreenshots` (only when
  `evidenceDirectory()` is nil: `CANADIAN_HAM_EXAM_TOOLS_EVIDENCE_DIR` absent/empty),
  `testRegularWidthInspectorAccessibilityAuditLightAndDark` and
  `testRegularWidthUsesInspectorAndKeepsAnswersHittable` (iOS idiom is not `.pad`).
  Authority is the unchanged conditions in
  `apps/apple/CanadianHamUITests/CanadianHamExamToolsUITests.swift`, with recorded skipped
  results in `docs/testing/task-33-ios-results.md` and TASK-65's reduced-batch record. These
  skips do not establish iPad audit coverage. The documented macOS incompatible UI-target
  exclusion (`-skip-testing:CanadianHamUITests`) and unchanged default-plan figure/title
  exclusions are test-selection exclusions, not new skips;
  reconcile them separately against the required platform/plan inventory.
- Every failure must show exact domain `com.apple.xcode.xctest.accessibilityAudit`, `Code=-56`
  and message `Audit failed to complete in time` (same localized description when supplied).
  A bare code, wrapper-only summary, different domain/message or unavailable detail is insufficient.
- Any actual accessibility finding, failed assertion, crash, launch/setup/test-runner failure,
  other failure or unknown diagnostic **blocks and stops normal qualification**. Missing evidence
  or interpretation doubt fails closed. Review and record ancillary warnings separately; an
  unclassified actual failure/crash is never just a warning. Post-run diagnostics-collection
  warnings are separate only when test execution finished and all public results/details remain
  available, complete and internally consistent; otherwise they block too.
- Record the engineering disposition as **PASS** (reconciled passing outcomes, only existing
  documented expected skips), **DEFERRED TIMEOUT** (all failures meet every condition above), or
  **BLOCKED** (anything else, including incomplete/not-run lanes). Keep exact test names, per-test
  `Failed` states, raw `xbuild` exit and suite status, logs and result bundles. A deferred timeout
  is unresolved validation, never a pass, fix, harmlessness or root-cause claim.
- For every lane, coordinator/reviewer must list **every deferred test identifier and count**,
  compare with known base/history (explicitly record an unavailable baseline), and record new
  timeout IDs and aggregate audit coverage in TASK-65/65.1. Moving timeout test names alone do
  not automatically create a new blocker, but a material/systemic increase or zero completed
  audits must be escalated to the owner **before merge**, not silently labeled DEFERRED TIMEOUT.
  This is human review/escalation, not a numerical waiver or scientifically established threshold;
  retain audit-completion evidence/limits, all raw failures and other blocking rules.
- Tests and separate plans still run in their normal required scope, including the quiet figure
  runner. A completed figure plan with only eligible timeouts allows pending required platform
  lanes to **proceed**, not an engineering merge yet. All required lanes must finish and receive
  independent result review with no other regressions before merge, plus current CI/Copilot gates.
  The figure plan is not generally nonblocking or untested; the consumed TASK-65.1.1 one-pass
  figure run must not be repeated under this decision.
- Keep every test method, plan, audit call, assertion, handler/helper, skip and approved exception
  unchanged. No automatic retry, catch/filter, new skip/exception, test deletion or blanket
  quarantine is authorized. Release-candidate/accessibility completion and all other release
  gates remain blocking under `docs/release/release-checklist.md`; this is engineering-only,
  not a release accepted-failure waiver or upload/deployment authorization.

### Engineering-only macOS hosted unit-lane exception for content-only beta slices (owner decision 2026-12-22)

Backlog `decision-4` (TASK-112) records a narrow engineering-only exception for the TASK-112
hint-only beta merge batch and going forward for similar content-only beta slices.

- **Scope:** for engineering merges only, when a content-only beta slice (such as question hints,
  explanations, lessons, figures, or bank/content data) affects macOS solely because shared
  content resources are bundled into the shared `CanadianHam` target, the macOS app-hosted
  unit-test lane is not required for engineering merge.
- **Honest status and progress-store safety:** when this exception applies, record the macOS
  hosted unit lane explicitly as **NOT RUN** — never as `PASS`, `Passed`, timed out, or
  `DEFERRED TIMEOUT`. Do not run the unisolated macOS test host against ordinary user progress
  storage, and do not inspect, reset, or modify the ordinary macOS progress store (`TASK-110`
  remains open to isolate the macOS unit-test host).
- **When macOS checks stay required:** required macOS checks remain mandatory whenever native
  code, Apple tests, Swift packages, string catalogues/SwiftUI text, or build/project/target
  configuration affecting macOS change.
- **Unchanged gates:** all non-Mac required checks and suites (web/content/schema/hint checks,
  local macOS `swift test` in `packages/content-swift` when triggered by lesson Markdown, hint,
  or figure-directive changes, and required iOS Default, tvOS, visionOS, and applicable
  watchOS/figure/title suites), all CI and Copilot gates, independent result review,
  `decision-3` (engineering-only accessibility-audit `Code=-56` timeout disposition), and all
  release-candidate (`task-1.6`), release, privacy/data-safety, and upload/distribution policies
  remain unchanged. No executable test target, scheme, test plan, guard, or CI workflow is
  weakened or changed, and this engineering-only exception grants no release-gate waiver,
  upload, deployment, Xcode Cloud, or distribution authorization.

### Approved accessibility audit exceptions
- Owner-delegated decision 2026-10-22, TASK-71: measured-contrast verification is approved only
  for new TASK-46.5 and TASK-46.6.1 audits unless widened by a later decision. Run the full default
  accessibility audit; ignore only contrast findings on non-nil elements whose element screenshot
  yields a measured WCAG contrast ratio of at least 4.5:1, logging label, frame and ratio in a
  keepAlways attachment. Non-contrast, nil-element, unmeasurable and lower-contrast findings fail.
  Existing audit helpers and tests remain unchanged except for the TASK-73 refinement below.
  - Coordinator decision 2026-10-24 under the owner delegation of 2026-10-22: the local occluded-or-measured composite also covers the new TASK-46.8.1 M1-round lesson-quiz audits.
  - Coordinator decision 2026-10-24 under the owner delegation of 2026-10-22: also covers the new TASK-46.7 review-item lesson-quiz audits.
  - TASK-73: the measured paths may retry any button's nil/below-4.5 full-image result with a
    6 pt horizontal / 2 pt vertical native-pixel crop. Discarded strips must contain only the
    crop background, a page-like outside background (most-covered non-crop-background strip
    cluster, contrast <= 1.5:1 against the crop background), or RGB-line blends (residual <= 8).
    Log the full-image ratio, whether the crop was used, and pixel insets in the keepAlways attachment.
- Coordinator decision 2026-10-23 under the owner delegation of 2026-10-22, TASK-73 limitation:
  the measured-contrast check cannot safely measure thin 2x strokes, and on iPad the audit
  intermittently flags a fully visible faded-practice line in the Try-it lesson. Only the new
  TASK-46.5 English light Try-it test on iPad skips its two full audits (all reveal assertions stay);
  iPhone keeps the light (default size) and dark (largest Dynamic Type) Try-it audits; the French
  test is reveal/state only; iPad keeps the dark audit. Remove this when TASK-73 makes 2x measurement safe.
  Existing audit helpers and tests remain unchanged.
- Lesson and Morse screens: owner decision 2026-10-12 approves ignoring only contrast audit issues
  whose element frame is not fully contained in the visible scroll area below an opaque navigation
  bar. Owner decision 2026-10-14 adds practice and mock exam screens to this same occluded-content
  rule. Nil-element findings, navigation-bar elements, fully visible contrast issues, and every
  non-contrast issue must still fail.
- Task-70 clarification, owner-delegated decision 2026-10-22: the occluded-content rule includes
  fully offscreen scroll-content descendants, not just frames intersecting the scroll view; the
  audit renders offscreen content as black and cannot measure its contrast. Keep the contrast-only,
  non-nil/non-zero frame, navigation-bar exclusion, scroll ancestry, not-fully-contained, and logging
  checks. Fully visible lone-bullet (`•`) and `Question N of M` contrast exceptions are conditional
  follow-up work and are not yet granted; rerun with the aligned helper first.
- Task-42 Morse course home lower-content audit: owner decisions 2026-10-12 and 2026-10-14 also
  approve the fully visible Morse settings-card note false positives. Only the Morse home
  lower-content audit may ignore `.contrast` findings whose `issue.element` identifier exactly equals
  `morse-settings-description` or `morse-settings-fixed-timing-description`; every other issue still
  fails.
- Task-44.3 exam tool: owner decision 2026-10-12 approves the medium-detent rule that text inside
  the exam tool panel's scroll content may be clipped at larger Dynamic Type sizes; task-44.3
  implements that exception.

## CI test guard
- The separate `Test guard` pull-request workflow runs the base branch copy of
  `scripts/check-test-guard.mjs` when it exists (falling back to the PR copy only while bootstrapping
  the checker), first with `--self-test` and then against the PR merge-base...head diff. The
  `Test guard` status check should be required in branch protection (coordinator configures this on
  GitHub).
- The guard fails when Apple diffs add, remove or narrow `performAccessibilityAudit` calls or handler
  code, change the named shared audit/positioning helpers listed in `SHARED_HELPERS`, call the approved
  exception helpers, add `.accessibilityHidden(true)`, add `.accessibilityElement(children: .ignore)` or
  `.accessibilityElement()`, add `XCTSkip`/`XCTSkipIf`/`XCTSkipUnless`, add `.minimumScaleFactor(` in app
  views, delete Swift `func test...` methods, or change the guard checker/workflow itself.
- A PR body line exactly matching `Test-guard-approved: task-<number>` or
  `Test-guard-approved: owner decision YYYY-MM-DD` approves intentional findings. The marker must start
  at the beginning of its own line with no bullet or indentation; markers inside fenced code blocks or
  HTML comments are ignored. Reviewers verify that the referenced task or owner decision actually
  approves the guarded change before accepting the marker.
- The workflow listens for PR body edits, so adding or fixing an approval marker starts a new
  `Test guard` run without pushing another commit. If GitHub does not start that edited-event run,
  re-trigger the separate `Test guard` workflow/check after saving the PR body rather than re-running
  an older failed run with its stale event payload or re-running all CI.
- The guard is a heuristic backstop, not a substitute for review; reviewers remain responsible for
  spotting test or audit weakening that does not match its patterns.

## Project notes
- Monorepo layout planned as `content/`, `apps/web/`, `apps/apple/`, `packages/`, `fixtures/`, `docs/`, and `tasks/`.
- Active app question bank remains ISED Basic 2025-07-15; delimited TXT SHA-256 `34c7cd7967addfde648c566d0ecf25bf3d1e071c603b5101cfecc7bd0cbc284f`.
- Advanced exception: verbatim Advanced question-bank source files may be vendored under `content/sources/ised/advanced-<title-page-date>/` only under the interim private-development policy in `docs/content-licensing.md`; no Advanced bank is active in the apps yet.
- Preserve ISED EN/FR question text verbatim; original lessons/explanations stay separate from official data.
- The repo stays private until T-009, which requires T-007 permission records and T-607 release checks; never make it public, deploy, or distribute builds before then, except internal TestFlight builds to App Store Connect team members (task-1.10; no external testers, public links, or App Store submission until task-1.7); see `docs/content-licensing.md` and `docs/release/testflight.md`.
- Owner decisions of 2026-12-13 (`docs/release/readiness.md`, Backlog `decision-1`): the owner's ISED permission attestation is accepted without a reference number, date or scope (none exists in the repo; never invent one); the history purge is canceled and history is kept; manual physical-device checks are waived, not performed. GitHub reported the repository public per the TASK-1.7 notes, but agents still must not change visibility, deploy, upload, submit or distribute, and every rule above and in the release docs (no-network, internal-testers-only, official reference sheet excluded from public builds, separate explicit authorization, known automated failures) stands until the owner changes it in a recorded decision.
- Apple app targets iOS/iPadOS 27.0, macOS 27.0, tvOS 27.0, and visionOS 27.0 minimums.
- Apple app release builds for v1 must work fully offline and collect no data; no networking code, third-party SDKs, analytics, or iCloud sync in v1.
- Optional CloudKit sync work may land on main only behind an off-by-default build gate for after v1: CloudKit, Push Notifications, and the remote-notification background mode are allowed only in the non-default `DebugCloudKit` Apple build configuration, which defines `ICLOUD_SYNC`. The gated container ID is `iCloud.org.davidjensenius.CanadianHam`. Default `Debug`/`Release`, CI, and the test commands below must have no iCloud or push capability, no remote-notification background mode, and no Settings iCloud toggle. v1 release builds must have no iCloud or push capability.
- Use `xbuild` for Apple builds/tests; never call `xcodebuild` directly.

## Apple builds
- Scheme: `CanadianHam`.
- Always run Apple builds/tests through `xbuild`, never direct `xcodebuild`.
- `xcode-select` points at CommandLineTools on this machine, so prefix Apple build/test commands with `DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer`.
- iOS builds/tests also compile the embedded watch app; build hosts need the watchOS SDK (and watchOS Simulator SDK for simulator runs).
- iOS simulator test command, using the single requested simulator destination and running both unit and UI tests:
  `DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer xbuild -project apps/apple/CanadianHam.xcodeproj -scheme CanadianHam -destination 'platform=iOS Simulator,name=iPhone 17 Pro' test CODE_SIGNING_ALLOWED=NO`
- macOS test command (unit tests only; UI tests are iOS-only, and SDK/platform overrides keep the auto platform target on macOS while signing locally):
  `DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer xbuild -project apps/apple/CanadianHam.xcodeproj -scheme CanadianHam -destination 'platform=macOS,arch=arm64' -skip-testing:CanadianHamUITests test SDKROOT=macosx SUPPORTED_PLATFORMS=macosx CODE_SIGN_IDENTITY=- CODE_SIGNING_ALLOWED=YES`
- tvOS simulator test command:
  `DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer xbuild -project apps/apple/CanadianHam.xcodeproj -scheme CanadianHamTV -destination 'platform=tvOS Simulator,name=Apple TV 4K (3rd generation)' test CODE_SIGNING_ALLOWED=NO`
- visionOS simulator test command:
  `DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer xbuild -project apps/apple/CanadianHam.xcodeproj -scheme CanadianHamVision -destination 'platform=visionOS Simulator,name=Apple Vision Pro' test CODE_SIGNING_ALLOWED=NO`
- watchOS simulator test command (unit and UI smoke tests):
  `DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer xbuild -project apps/apple/CanadianHam.xcodeproj -scheme CanadianHamWatch -destination 'platform=watchOS Simulator,name=Apple Watch Series 12 (42mm),OS=27.0' test CODE_SIGNING_ALLOWED=NO`
- visionOS generic simulator build fallback if the named simulator runtime is unavailable:
  `DEVELOPER_DIR=/Applications/Xcode.app/Contents/Developer xbuild -project apps/apple/CanadianHam.xcodeproj -scheme CanadianHamVision -destination 'generic/platform=visionOS Simulator' build CODE_SIGNING_ALLOWED=NO`
- Regenerate the Apple project after editing `apps/apple/project.yml` or target membership:
  `cd apps/apple && /opt/homebrew/bin/xcodegen generate --spec project.yml`
- Check regeneration determinism by running the XcodeGen command twice and confirming `git diff -- apps/apple/CanadianHam.xcodeproj` is empty.
- Commit both `apps/apple/project.yml` and the generated `apps/apple/CanadianHam.xcodeproj` so Xcode can open the project without XcodeGen.

## Backlog.md task workflow (all agents)
Backlog.md (`.backlog/`) is the single source of truth for work. The GitHub Project is the live board,
mirrored from every worktree by [`djensenius/backlog-sync`](https://github.com/djensenius/backlog-sync);
never track work directly on GitHub except for owner-created issues with the `inbox` label.

- At the start of a session, run `backlog instructions overview`, then read the detailed guide for the
  action you are about to take. Coordinators also check for open GitHub issues labelled `inbox`, triage
  them into Backlog tasks (search first), and remove the label manually after triage because this
  repository uses backlog-sync `inbox.mode: manual`.
- Always use the `backlog` CLI to read and change tasks, with `--plain` for output meant for agents
  (`backlog task list --plain`, `backlog task view task-12 --plain`, `backlog board`). Never create or
  edit files in `.backlog/` directly.
- Task changes are auto-committed (`autoCommit: true`) on the branch you run the CLI on. Start and
  update a task from its own branch/worktree: set it In Progress and assign it there, then make every
  later change (plan, notes, checked criteria, final summary, Done) from the task's worktree so it
  reaches main through the PR. The GitHub Project is kept current from worktrees; `backlog board` on
  main catches up when PRs merge. If a merge conflicts only in a task file under `.backlog/`, keep the
  branch's version.
- Before creating a task, search first (`backlog search "<words>" --plain`) and don't duplicate an
  existing task; extend it or ask instead. Create new tasks (including inbox triage) on a branch and
  land them through a PR because `main` is PR-only. New tasks need a clear description and acceptance
  criteria (`--ac`), and use `--dep` for dependencies and `-p` for subtasks.
- Before writing code, add a short implementation plan: `backlog task edit task-12 --plan "1. ..."`.
- Put the task ID in the branch name and PR title, e.g. branch `task-12-short-slug`, worktree
  `../canadian-ham-task-12`, PR "task-12: Short title".
- While working, record progress with `--append-notes`. Scope outside the acceptance criteria needs a
  follow-up task or the owner's OK; don't silently expand a task.
- When finished: verify each acceptance criterion with real evidence, then check it
  (`--check-ac <n>`), add implementation notes, write `--final-summary`, and move the task to `Done`.
- If you're blocked: say so in the task notes (`--append-notes "Blocked: ..."`), leave the task
  `In Progress`, and tell the owner (subagents tell the coordinator).

<!-- BACKLOG.MD GUIDELINES START -->
<!-- backlog.md-instructions-version: 1.53.0 -->
<CRITICAL_INSTRUCTION>

## Backlog.md Workflow

This project uses Backlog.md for task and project management.

**At the beginning of each conversation in this project, run `backlog instructions overview` before answering or taking action. Re-read it only if you have not read it yet in the current conversation.**

Use the overview to decide whether to search, read, create, or update Backlog tasks.

Before task lifecycle actions, read the matching detailed guide:
- `backlog instructions task-creation` before creating or splitting tasks
- `backlog instructions task-execution` before planning, changing status or assignee, adding a plan or implementation notes, or implementing task work
- `backlog instructions task-finalization` before checking acceptance criteria, writing final summaries, or moving tasks to terminal statuses

Use `backlog <command> --help` before running unfamiliar commands. Help shows options, fields, and examples.

Do not edit Backlog task, draft, document, decision, or milestone markdown files directly. Use the `backlog` CLI so metadata, relationships, and history stay consistent.

</CRITICAL_INSTRUCTION>
<!-- BACKLOG.MD GUIDELINES END -->
