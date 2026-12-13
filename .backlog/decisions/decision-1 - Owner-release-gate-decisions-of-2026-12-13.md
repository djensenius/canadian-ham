---
updated_date: '2026-12-13T02:56:29Z'
id: decision-1
title: Owner release-gate decisions of 2026-12-13
date: '2026-12-13T02:43:34Z'
status: accepted
---
## Context

<!-- SECTION:CONTEXT:BEGIN -->
The owner (conversation began 2026-12-12 local; decision recorded 2026-12-13 UTC) answered the three long-standing owner gates: the ISED written-permission record (TASK-1.1), the out-of-scope reference-PDF history purge (TASK-1.8), and the manual physical-device acceptance checks (TASK-29, 14.3, 14.5, 14.6, 54). Several documents and tasks still present these as current blockers.
<!-- SECTION:CONTEXT:END -->

## Decision

<!-- SECTION:DECISION:BEGIN -->
1. OWNER ATTESTATION: the owner attests that ISED permission was obtained and asks that it be accepted without further proof. No reference number, permission date, exact scope or evidence location was supplied; none is recorded and none may be invented. This is an attestation, not a written-permission record, and it does not establish that the scope covers the official reference sheet, the Advanced bank, public release or any particular artifact.
2. HISTORY PURGE CANCELED: repository history is kept intact. No git filter-repo purge, fresh repository or force-push is authorized or was performed (TASK-1.8 canceled). The English Basic reference PDFs remain in history, which the owner accepts as a risk. Repository visibility was not changed by this decision.
3. MANUAL ACCEPTANCE WAIVED: manual physical-device checks (Apple TV VoiceOver, Apple Watch haptics/VoiceOver/install, iPhone Duo hardware, watch install) are assumed acceptable unless the owner reports bugs. They were not performed; no device results exist and none may be claimed. A bug report reopens the matching work.
4. Engineering first: remaining work is organized in three milestones (Engineering complete, Release qualification and delivery, Post-v1) with engineering sequenced first.
<!-- SECTION:DECISION:END -->

## Consequences

<!-- SECTION:CONSEQUENCES:BEGIN -->
Tasks whose only remaining scope was owner proof or device observation can close with an explicit owner-waived disposition. The owner's attestation is accepted as sufficient for the old proof gate and the owner is not asked for new proof; it is not new permission metadata, and no blanket reference-sheet or public-distribution authorization is inferred. Decision 2A, the public-release gate prose, the "Release review status" field and the unchanged executable checker (scripts/check-release-permission.mjs, deploy-web.yml) stay in force and fail closed until TASK-103 reconciles them through an explicit owner decision; the official reference sheet stays excluded from public/default builds. Known automated failures (TASK-54 Duo simulator tests, TASK-65/65.1 flakes and timeouts), the release-candidate pass (TASK-1.6), TASK-1.7, the no-network and internal-testers-only rules, the product policy for Reduce Motion and no flashing Morse beacon (automated coverage tracked in TASK-105), and the need for separate explicit authorization of any upload, deployment, visibility change or App Store submission all stay in force. Web deployment remains technically blocked until TASK-103 lands.
<!-- SECTION:CONSEQUENCES:END -->

## Alternatives

<!-- SECTION:ALTERNATIVES:BEGIN -->
Demand the permission reference, date and scope before accepting (rejected by owner); purge history or publish from a fresh repository (rejected by owner); run the physical-device sittings before closing (waived by owner).
<!-- SECTION:ALTERNATIVES:END -->

