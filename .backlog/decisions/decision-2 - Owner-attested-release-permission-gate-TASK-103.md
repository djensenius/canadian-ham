---
id: decision-2
title: Owner-attested release permission gate (TASK-103)
date: '2026-12-13T03:29:58Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
TASK-103 reconciles the release-permission checker (scripts/check-release-permission.mjs, run by deploy-web.yml), the permission record in docs/content-licensing.md, the public-release gate prose, the Release review status field and decision 2A with decision-1 (2026-12-13), in which the owner attested that ISED permission was obtained and asked that it be accepted without further proof. Provenance: this applies the explicit owner decision already recorded in decision-1 and the owner's later "Do it" instruction authorizing the Engineering milestone work (TASK-103, m-2). It is not a new owner approval, not new permission metadata and not a release authorization. The owner is not asked for proof again.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
1. REPRESENTATION (TASK-103 AC #1). The permission record gets an explicit "Permission basis" row, either written-permission (the existing path; a record with no basis row is treated as written-permission) or owner-attestation. An owner-attestation record carries an "Owner attestation" row in the exact form "attested by: <owner>; decision: decision-N; decision date: YYYY-MM-DD; statement: <explicit statement>". The checker accepts only attested-by equal to the Permission holder row, an accepted owner decision from a closed list (decision-1, 2026-12-13) and a statement that explicitly attests that ISED permission was obtained, without negating or conditional wording. The decision date is the date of the owner decision, never an ISED permission date.
2. NO FABRICATED METADATA. In an owner-attestation record the ISED reference number, Permission date, Permission scope and Storage location for permission evidence must be exactly "Not supplied by owner", and Covered source artifacts, Covers verbatim question text as app data and Covers official reference sheet in app tools must be exactly "Not established by attestation". Request status must start with "Owner attestation accepted (decision-N)" and must not record a written grant. Any invented reference, date, scope, evidence location or coverage claim fails the checker. The attestation is never treated as written permission scope.
3. FAIL CLOSED. Unknown, duplicate, mixed or ambiguous basis/attestation rows, a missing or malformed attestation, an unaccepted decision or date, partial records and written-permission fields mixed with an attestation fail. The written-permission path and its negative cases are unchanged.
4. RELEASE REVIEW STAYS SEPARATE. "Release review status" is independent of the basis: an attested record passes the checker only if the review is recorded as Cleared with no blocking, pending or negating wording. The live record stays "Blocked" until the TASK-1.6 release-candidate pass, the repository-history and release-artifact review required by the public-release gate, and the owner's explicit approval of the specific release action are recorded. A passing checker is a prerequisite, not a deployment, upload, submission or visibility authorization; deploy-web.yml stays manual-only and unchanged.
5. DECISION 2A AND THE OFFICIAL REFERENCE SHEET. Decision 2A remains an internal-TestFlight-only risk exception. The official reference sheet stays excluded from public/default web and Apple builds (OFFICIAL_REFERENCE_SHEET build switches unchanged) unless the owner separately and explicitly decides otherwise. 2A's condition that written ISED permission cover the sheet applies if a public artifact would include the sheet; a public artifact without the sheet is not blocked by that condition and no new proof is demanded for an absent sheet. The attestation does not establish sheet, Advanced-bank or public-distribution scope, so including the sheet publicly still needs a separate explicit owner decision that records the scope the owner relies on.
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

