---
id: TASK-112
title: Qualify the reviewed B001 and B005 hint batch once
status: To Do
assignee: []
created_date: '2026-12-15T00:22:44Z'
labels: []
milestone: m-2
dependencies: []
priority: high
type: task
ordinal: 215000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
After independent review and exact-head CI/Copilot for B001 PR1490 and the B005 hint PR, freeze current main plus B001 then B005 pins. Run required iOS Default, macOS units, tvOS and visionOS suites once each in one serialized merge batch using xbuild, complete public per-test reconciliation and the existing engineering-only audit-timeout policy. No watch/figure/title plan is required for verified hint-only target membership. Old lesson qualification is history, not reusable evidence for changed hints. Held1472 rationale edits and blocked1434 stay excluded. This is engineering qualification, not RC or release authorization.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Final exact main/B001/B005 full commit pins and resulting train/tree/input manifests are frozen and independently reviewed after content CI/Copilot gates; official bank, explanations, lessons and held1472/blocked1434 inputs remain unchanged.
- [ ] #2 Each required full platform lane executes at most once serially through xbuild on verified installed runtimes and explicit owned destinations, with raw command/exit/log/xcresult/runtime and every expected unique per-test outcome/detail reconciled. No automatic retries, new skips/exceptions, audit narrowing or hidden setup failures.
- [ ] #3 Manual result review preserves every raw failure and permits only fully evidenced exact accessibilityAudit Code=-56 timeouts as engineering DEFERRED TIMEOUT under decision3; actual findings, other failures, missing results or material/systemic coverage concerns block or escalate. History and unavailable controlled baseline are recorded; no pass/fix/RC/release claim is inferred.
- [ ] #4 Independent evidence review, current exact-head CI/Copilot and landed-source input identity are verified before ordered engineering merges; per-test results are recorded in notes/PRs. Only completed owned resources are cleaned, with required logs/bundles/images/symbols and recovery state retained. No uploads/deployment or release workflows.
<!-- AC:END -->
