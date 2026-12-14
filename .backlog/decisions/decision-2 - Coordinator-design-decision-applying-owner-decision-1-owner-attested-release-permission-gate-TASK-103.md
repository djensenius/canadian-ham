---
updated_date: '2026-12-13T03:39:48Z'
title: >-
  Coordinator design decision applying owner decision-1: owner-attested release
  permission gate (TASK-103)
id: decision-2
date: '2026-12-13T03:29:58Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
TASK-103 reconciles the release-permission checker (scripts/check-release-permission.mjs, run by deploy-web.yml), the permission record in docs/content-licensing.md, the public-release gate prose, the Release review status field and decision 2A with decision-1 (owner decision, 2026-12-13), in which the owner attested that ISED permission was obtained and asked that it be accepted without further proof.

PROVENANCE. This is a COORDINATOR DESIGN/IMPLEMENTATION DECISION, not an owner decision. The only owner decision is decision-1. The owner's later "Do it" instruction authorizes implementing TASK-103 per decision-1, with no additional proof requested; it is not a new owner decision and does not authorize any distribution, deployment, upload, submission, visibility change or inclusion of the official reference sheet. Where this record reads decision 2A, the public-release gate or the Release review status field, it is the coordinator's application of decision-1 and the existing default exclusion of the official sheet; the owner may overrule it.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
1. REPRESENTATION (TASK-103 AC #1). The permission record gets an explicit "Permission basis" row, either written-permission (the existing path; a record with no basis row is treated as written-permission) or owner-attestation. The checker pins the accepted owner attestation exactly: the "Owner attestation" cell, "Permission holder" and "Request status" must match, character for character, the entry for decision-1 (decision date 2026-12-13, the owner decision date, never an ISED permission date; the statement that the owner attests ISED permission was obtained and asks that it be accepted without further proof; the status "Owner attestation accepted (decision-1); no written ISED permission record exists in this repository."). Rewording, extension, conditional/negated/homoglyph variants and appended status text fail because they are not the pinned text, not because of a word list. Another attestation needs a reviewed change to the checker.
2. NO FABRICATED METADATA. In an owner-attestation record the ISED reference number, Permission date, Permission scope and Storage location for permission evidence must be exactly "Not supplied by owner", and Covered source artifacts, Covers verbatim question text as app data and Covers official reference sheet in app tools must be exactly "Not established by attestation". Only the rows of the record schema are allowed in attestation mode; unknown or case/spacing-variant rows fail. Written-permission records reject case/spacing variants of recognised field names and keep ignoring unrelated rows. The attestation is never treated as written permission scope.
3. FAIL CLOSED. Unknown, duplicate, mixed or ambiguous basis/attestation rows, a missing or inexact attestation, partial records and written-permission fields mixed with an attestation fail. The written-permission path and its negative cases are unchanged.
4. RELEASE REVIEW AND ACTION BINDING. "Release review status" is independent of the basis. In an owner-attestation record it must be exactly "Cleared on YYYY-MM-DD for: <action>[, <action>]" with a real calendar date and distinct actions from web-deploy, repository-public, external-testflight, app-store-submission. The checker takes an action (default web-deploy, which is what deploy-web.yml runs; --action selects another) and fails unless the review names it, so a clearance for one action does not open the web deploy gate. The looser original predicate (starts with "Cleared", no negating word) remains only for written-permission records, is documented as legacy, and is not used by the live record. The live record stays "Blocked" until the TASK-1.6 release-candidate pass, the repository-history and release-artifact review, and the owner's explicit approval of each named action are recorded. A passing checker is a prerequisite, not authorization of any action; deploy-web.yml stays manual-only and unchanged.
5. DECISION 2A AND THE OFFICIAL REFERENCE SHEET (coordinator application of decision-1). Decision 2A remains an internal-TestFlight exception. The official reference sheet stays excluded from public/default web and Apple builds (OFFICIAL_REFERENCE_SHEET build switches unchanged) unless the owner separately and explicitly decides otherwise. The docs read 2A's written-coverage condition as applying to a public artifact that includes the sheet, so an artifact without the sheet is not asked for proof about an absent sheet; the attestation establishes no sheet, Advanced-bank or public-distribution scope, so including the sheet publicly needs written ISED permission covering it plus a separate explicit owner decision. This is not an owner authorization of any public action.
6. HISTORY AND BOUNDARIES. History stays intact (decision-1). Public release, repository visibility changes, web deployment, uploads, external TestFlight and App Store submission each remain separately owner-authorized and gated by the release-candidate pass and release review.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
The checker, its self-test (positive and negative cases, plus a live-record invariant that the real record can fail only on Release review status) and docs/content-licensing.md, docs/release/web-deploy.md, docs/release/release-checklist.md and docs/release/readiness.md describe exactly this behaviour. Run on the live record, the real checker still exits 1 until the release review is recorded as Cleared. No workflow, build switch or exclusion changes.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Demanding a reference number, date and scope (rejected by the owner in decision-1). Writing placeholder metadata or a granted status for the attestation (rejected: fabricates permission). Substring-matching a phrase such as "owner attestation" (rejected: not an identified owner, decision and dated statement). Treating the attestation as clearing the release review (rejected: release qualification remains a separate gate).
<!-- SECTION:ALTERNATIVES:END -->

