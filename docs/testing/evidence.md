# Test evidence artifacts

Most UI evidence screenshots are attached to their XCTest result bundle automatically. Tests only write PNGs into the working tree or another directory when an explicit evidence directory is provided.

## Engineering result review

Use **PASS**, **DEFERRED TIMEOUT** or **BLOCKED** under the exact
[AGENTS evidence checklist](../../AGENTS.md#engineering-only-audit-timeout-disposition-owner-decision-2026-12-14)
(owner `decision-3`, 2026-12-14, TASK-109). This is manual review of complete public results,
not an executable classifier. Keep selected inventory, source pin, command/runtime, per-test
status/details, raw `xbuild` exit/suite status and artifacts. Missing data stays BLOCKED.
Engineering deferral never establishes release qualification or accessibility completion.

### Current engineering status 2026-12-14 (after M1/M5 merge; TASK-111)

This dated summary is the **current** engineering status. It supersedes the status wording
(pending lanes, "NOT RUN", open TASK-65.1.1, no source PR qualified or merged) in the
reassessment below and in the older readiness and owner-gate notes. The raw failed figure
run and its history below are unchanged. Accepted owner `decision-3` (TASK-109) is unchanged.

**Engineering: DEFERRED TIMEOUT, not a clean all-green pass.** Combined result:
**747 cases = 742 Passed + 2 raw Failed + 3 known Skipped.**

| Lane (frozen `cf95ef4c9240292e8582f34dd28f48e41b7594dd`) | Selected | Result | Raw failures |
| --- | ---: | --- | ---: |
| iOS `CanadianHamDefault` | 428 | 425 Passed + 3 known Skipped | 0 |
| macOS unit tests | 226 | 226 Passed | 0 |
| tvOS | 26 | 26 Passed | 0 |
| visionOS | 19 | 19 Passed | 0 |
| `CanadianHamLessonFigures` (the run recorded below, **not rerun**) | 48 | 46 Passed + 2 Failed, raw `xbuild` exit 65 | 2 |

- The three known skips are the existing iPhone source skips in `CanadianHamExamToolsUITests`
  (see the AGENTS disposition); they establish no iPad audit coverage.
- The four full-platform lanes each ran once, serially through `xbuild`, with every selected
  leaf, public detail, log and summary reconciled and raw exit 0. No test, plan, audit,
  helper, skip or exception was changed, and no test was rerun. (The first tvOS attempt used
  a wrong simulator device type and failed in setup before any test ran; it was corrected
  once, with explicit coordinator authorization, as a setup correction, not a test retry.
  TASK-65.1.1 holds the record.)
- The only two raw Failed tests remain exactly
  `testModule5LessonFiguresLightPart3NextLesson()` and
  `testModule6LessonFiguresLightPart1NextLesson()`, each an exact
  `com.apple.xcode.xctest.accessibilityAudit` `Code=-56` `Audit failed to complete in time`
  timeout. They remain Failed and **unresolved validation**: not fixed, not harmless and no
  cause is established. The consumed figure plan must not be repeated.
- **Deferred set and coverage (decision-3 record):** no new deferred ID appeared in the four
  platform lanes; the deferred set is exactly the two figure IDs above. Earlier timeouts
  (`testModule1LessonFiguresLightPart1NextLesson()`, `testModule5LessonFiguresLightPart4()`
  and the older product M1 French largest-text light/dark timeouts) stay history; the
  corresponding methods passing now is not proof of a fix or cause. A controlled full-plan
  baseline for the frozen source is **unavailable**. Of the 46 passing figure methods, 45
  are audit-bearing and 1 is structural (`testLessonFigureTextEquivalentsStartCollapsedAndExposeEachRowOnce`);
  46 is therefore **not** a count of completed individual audits, and the two failed methods
  are not completed coverage. At least 23 audit-bearing full-platform methods also passed
  (a source-checked lower bound). No material or systemic increase and no zero-audit-completion
  condition was observed, so no additional owner escalation was triggered by this record.
- Reviewed ancillary warnings (iOS runtime advisories, duplicate Apple accessibility class
  warnings, a macOS startup Core Data warning against an existing developer sandbox
  `Progress.store`) were checked by the coordinator against earlier passing runs and the
  public logs, not by an independent reviewer. They are not Code=-56 exceptions and not
  claims of fixed, harmless or causal. The `Progress.store` store was never reset or inspected;
  macOS unit-test host isolation from existing app progress is the separate follow-up TASK-110.

**Merged source.** The integrated M1/M5 work merged to `main` in this order:
- tracking PR #1486, main `022072610b6412926734ba350b115919fb6d9b79`;
- M1 PR #1282, main `f5b2177395f7f712c01ec961fd5b9d42f134442e`;
- M5 PR #1286, main `9ac17b8ad10ca67ceeb28f1d20c89b7e3903443b`;
- closure/tracking PR #1487, main `12e7d49ea74070f963dd5fa4c570455bdebccb1c`.

Frozen identity: `cf95ef4c9240292e8582f34dd28f48e41b7594dd` = main
`61b0fbe515ca4e6b57628cb42cf29341ede3b028` + M1 pin
`25e6ba14dfd8d62ebbcc74afeb2b5f52a01808ec`, then M5 pin
`a4b0b5ba31bf5a7c09450ee2fbd791916d229d01`. The coordinator's recorded comparison found
every merged app, test, content, resource, fixture, package, workflow and test-plan input
byte-identical to the frozen pin; only non-compiled docs/Backlog metadata differ. Post-merge
checks on main (typecheck, test, links, schemas, import, hints, figures, `build:web`, the
web URL/CSP audit and `backlog doctor`) passed, as TASK-65.1.1 records.

**Task status.** TASK-96.1, TASK-96.9 and TASK-65.1.1 are Done as engineering records under
decision-3 (not clean-pass claims). TASK-65 and TASK-65.1 remain open with unresolved
accessibility validation. PR #1472 / TASK-96.10.1 stays held and draft PR #1434 /
TASK-96.20 stays policy-blocked; neither was touched.

**Not cleared.** Release-candidate qualification, accessibility completion, manual,
legal/privacy and release gates stay uncleared ([release checklist](../release/release-checklist.md#accessibility)).
Nothing here authorizes an upload, deployment, Xcode Cloud or App Store Connect action,
submission, distribution, visibility change, retry, new skip or exception, or any wider
policy. TASK-65.1.1 holds the full command, artifact and review record.

### Integrated M1 M5 figure reassessment 2026-12-14

> **Historical snapshot.** This reassessment records the figure run and the policy state when
> it was written. Its "pending lanes", "NOT RUN", "no source PR is qualified or merged" and
> "TASK-65.1.1 remains open" wording is superseded by the current status above. The raw
> figure results and failure details here stay unchanged.

**Engineering: DEFERRED TIMEOUT; XCTest/suite: Failed; raw xbuild exit: 65.** No test reran.
Frozen source `cf95ef4c9240292e8582f34dd28f48e41b7594dd` integrated exactly:
- main `61b0fbe515ca4e6b57628cb42cf29341ede3b028`;
- then M1 PR #1282 `25e6ba14dfd8d62ebbcc74afeb2b5f52a01808ec`;
- then M5 PR #1286 `a4b0b5ba31bf5a7c09450ee2fbd791916d229d01`.

The unchanged full
`CanadianHamLessonFigures` plan ran once via the quiet runner on iPhone 17 Pro,
iOS 27.2 / 24B8117. TASK-65.1.1 retains the command/provenance and original stopped result.
Public artifacts remain at `/Users/david/lesson-qualification-20261214-73Rk6J/figures`:
`figures.xcresult`, `command.txt`, `xbuild.exit`, `xbuild.log`, `load.log`, `summary.txt`,
`public-summary.json`, `public-tests.json`, all 48 `test-details` and `reconciliation.json`.
Raw artifacts and both earlier reviews remain retained; none was rewritten by this reassessment.

Frozen source inventory, unique public leaves, log statuses, summary counts and all per-test
single-run details reconcile: **48 expected/observed = 46 Passed + 2 Failed + 0 Skipped**,
0 expected failures, no missing/extra/duplicate results. Both Ohm's-law methods passed.
The only recorded test failures are:

| Failed test (`CanadianHamLessonFiguresUITests/`) | Whole-method seconds | Recorded source |
| --- | ---: | --- |
| `testModule5LessonFiguresLightPart3NextLesson()` | 93.264428973 | `CanadianHamLessonFiguresUITests.swift:344` |
| `testModule6LessonFiguresLightPart1NextLesson()` | 141.290890932 | `CanadianHamLessonFiguresUITests.swift:344` |

Both separate details and summary report `Error Domain=com.apple.xcode.xctest.accessibilityAudit
Code=-56 "Audit failed to complete in time"` with `NSLocalizedDescription=Audit failed to
complete in time`, from unchanged `auditIgnoringOccludedLessonTextContrast(app:)` at line 344.
No separate assertion, accessibility finding, crash or other test failure is reported in these
complete public records. That is negative evidence limited to this run, not proof of no defect
or of an audit's completed accessibility coverage. Whole-method durations are not audit durations.

Two ancillary contexts remain recorded, not suppressed or inferred causal:
- Public log line 8547 warns `Class UIAccessibilityLoaderWebShared is implemented in both`
  Apple `WebCore.axbundle/WebCore` and `WebKit.axbundle/WebKit`: `This may cause spurious
  casting failures and mysterious crashes. One of the duplicates must be removed or renamed.`
  The coordinator reviewed it as a duplicate runtime-class warning, not an observed crash or
  additional test failure. The public summary's `runtimeWarnings` is empty and complete results
  reconcile. This is not a harmlessness claim, permission to alter Apple bundles or timeout cause.
- After execution and the 48-test/two-failure summary, log lines 60256–60257 report
  `Failure collecting diagnostics from simulator` / unable to find `simctl` (error 72).
  Complete public results/details remain available and consistent. This post-run collection
  warning does not add a test failure here; unavailable/truncated results would instead block.

This manual reassessment applies decision-3 only to the engineering stop/merge boundary;
original Failed statuses, old reviews and unresolved timeouts remain. Moving failure cases and
host-load/data associations establish neither cause nor fix. No automatic retry, audit/helper/
plan/assertion/skip/exception change or whole-figure-plan waiver is authorized.

**Timeout accumulation review:** the lane above has exactly the two deferred IDs listed in the
table, 46 passing methods and no skips. Historical TASK-65.1/65.1.1 records instead include
`testModule1LessonFiguresLightPart1NextLesson()` and `testModule5LessonFiguresLightPart4()`
timeouts; both passed this run. The two current timeout IDs are new relative to that recorded
pair, not proof of new causation or a fix. A directly comparable full-plan base-run baseline
is unavailable in this reassessment; targeted/historical outcomes do not supply one. These
are aggregate method outcomes, not a count of individual completed audit calls or proof that
the two failed methods completed all audits. Coordinator/reviewer must record every deferred
ID/count/lane and aggregate audit coverage in TASK-65/65.1 as each pending lane completes,
compare known history or state baseline unavailable, and escalate a material/systemic increase
or zero audit completion to the owner before merge. New timeout names alone do not silently
become new blockers; this safeguard is human review, not a numeric waiver or causal threshold.
The existing two-timeout/46-pass figure run remains eligible pending the four full lanes.

**Historical pending plan (superseded: the four lanes ran and the PRs merged; see the current status above):** iOS `CanadianHamDefault`, macOS, tvOS and visionOS full suites
are **NOT RUN / BLOCKED for engineering completion**. They must run on the exact frozen
`cf95ef4c9240292e8582f34dd28f48e41b7594dd` integration with the full pins/order above. If
needed, recreate a checkout of the retained frozen ref; do not merge current main or evolving
PR refs. After policy review the coordinator may proceed with those remaining lanes once,
serially through `xbuild` under existing ownership/lock rules, reconcile every selected outcome,
and stop on any noneligible failure or incomplete data.

Any compiled app/package code, test, resource, fixture or test-plan input drift from that frozen
integration voids reuse of the existing figure eligibility and requires **separate owner
authorization for fresh figure qualification**; no silent rerun is allowed. Metadata-only docs/
Backlog task-progress changes may differ only after recorded byte-identity verification of
all build/test inputs, without new Apple execution for that verification. A different commit SHA
alone is not invalidation. This docs-only policy implementation does not change frozen code.
Do **not** repeat the consumed figure plan. watchOS and title sweeps were not affected/required
for this M1/M5 qualification. Engineering merge still waits for all required lanes and independent
result review plus current CI/Copilot. TASK-65/65.1/65.1.1 remain open; no source PR is qualified
or merged. PR #1472's independent held gate and draft #1434's policy block are unchanged.
The [release checklist](../release/release-checklist.md#accessibility), final owner approval,
legal/privacy/distribution gates and previous manual waivers remain separate and uncleared.

## Lesson figure screenshots

`CanadianHamLessonFiguresUITests` writes figure evidence PNGs only when `CANADIAN_HAM_FIGURE_EVIDENCE_DIR` is set to a non-empty directory path. Without the variable, the screenshots remain XCTest attachments and no files are written.

## Exam-tool screenshots

`CanadianHamExamToolsUITests/testCaptureCalculatorEvidenceScreenshots` writes calculator evidence PNGs only when `CANADIAN_HAM_EXAM_TOOLS_EVIDENCE_DIR` is set to a non-empty directory path. Without the variable, the screenshot-capture test is skipped and no files are written.

When passing either evidence path through an Xcode/xbuild UI-test runner environment, use the `TEST_RUNNER_` prefix form (for example, `TEST_RUNNER_CANADIAN_HAM_EXAM_TOOLS_EVIDENCE_DIR=/tmp/exam-tool-evidence`) so the value reaches the test runner process. Keep evidence paths outside the repository unless the task explicitly asks to refresh checked-in evidence.
