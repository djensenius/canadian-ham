---
id: decision-3
title: >-
  Owner engineering-only accessibility-audit timeout disposition of 2026-12-14
  (TASK-109)
date: '2026-12-14T19:49:41Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
Owner decision dated 2026-12-14: explicitly approve unblocking engineering merges for fully evidenced XCTest accessibility-audit Code=-56 timeouts while retaining all tests and all other failure gates. This records the decision, not private correspondence or a new test result.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
For engineering only, after a required lane completes, coordinator/reviewer review may record DEFERRED TIMEOUT only when every selected expected case, unique leaf, count, status, log and per-test failure detail reconciles completely, and every failure is exactly domain com.apple.xcode.xctest.accessibilityAudit, Code=-56, message "Audit failed to complete in time" (same localized description when supplied). Missing, extra, duplicate, contradictory, truncated or unknown data, unexplained skips, actual accessibility findings, assertions, crashes, launch/setup/runner failures or any other test failure mean BLOCKED and stop normal qualification. PASS means reconciled passing outcomes, with only already documented expected skips; DEFERRED TIMEOUT never changes Failed to Passed or the raw xbuild/suite exit/status.
Tests, separate plans, audit calls, assertions, handlers, helpers and existing skips/exceptions remain unchanged and run in their normal required scope. No classifier, retry/catch/filter, new skip/exception, suppression or deletion is authorized. Completed timeout-only figure results may allow the pending platform lanes to proceed, not omission/repetition of the figure plan. Engineering merge still waits for every required lane to complete, independent result review with no other regressions, and current CI/Copilot gates.
This supersedes ONLY the prior engineering stop/merge boundary for these evidenced timeouts, including the stop-on-any-failure wording in TASK-65.1.1 and corresponding AGENTS merge-batch guidance. It does not supersede the historic failed attempt, consume a second figure run, waive actual findings or other failures, or clear PR1472/1434 independent gates.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Audit timeouts remain unresolved validation, not passes, fixes, harmlessness or causal evidence. TASK-65/65.1/65.1.1 remain open. Full evidence and raw statuses are retained; ancillary post-run diagnostics warnings qualify only if completed test results remain complete and consistent. Records without evidence stay BLOCKED. Release-candidate and accessibility completion remain separately blocking: this is not a release accepted-failure waiver. Prior manual waivers, legal/privacy/reference-sheet requirements and final owner release approval are unchanged. No upload, deployment, Xcode Cloud, App Store Connect, submission, distribution, visibility change or history rewrite is authorized.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Keep every timeout an engineering stop (superseded only at the exact evidenced boundary above); weaken or remove audits, add retries or suppress failures (not authorized); infer release approval from engineering progress (not authorized).
<!-- SECTION:ALTERNATIVES:END -->

