---
id: TASK-1.1
title: Record ISED permission (reference number, date, scope)
status: Done
assignee:
  - '@djensenius'
created_date: '2026-10-01T02:27:00Z'
updated_date: '2026-12-13T02:56:53Z'
labels:
  - release
  - legacy:T-007
  - owner-attested
milestone: m-0
dependencies: []
parent_task_id: TASK-1
priority: high
ordinal: 2000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner task. The ISED Crown copyright clearance request (Basic and Advanced banks) was submitted through ISED's online form on 2026-10-02 at 08:34 and is awaiting a reply. Once ISED grants written permission, record the reference number, date and exact scope (including bundling verbatim question text as app data) in docs/content-licensing.md. Blocks every public-release step. Legacy: T-007.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 The permission request has been sent to ISED
- [x] #2 Owner attestation of 2026-12-13 (decision-1) that ISED permission was obtained, accepted without further proof, is recorded in docs/content-licensing.md and docs/release/readiness.md without inventing a reference number, date or scope
- [x] #3 Superseded, not satisfied: the written permission reference number, date, scope and explicit coverage of bundling verbatim EN/FR question text were not supplied and are not recorded; permission-record fields stay Pending and the release-permission gate is unchanged (TASK-103)
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Record the 2026-10-02 online-form submission and the submitted scope in docs/content-licensing.md, docs/requirements.md and the Basic source manifest.
2. Replace the stage-by-stage About status with stable "requested, not yet granted" wording on web, iOS/macOS, tvOS and visionOS.
3. Validate the docs, web and all four Apple platforms; check AC #1 only.
4. When ISED replies: record the reference number, date and scope, then check AC #2 and #3.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
AC #1 evidence: Owner reported submitting the permission request through ISED's online 'Apply for Crown Copyright Clearance' form at https://ised-isde.canada.ca/site/ised/en/apply-crown-copyright-clearance on 2026-10-02 at 08:34 local time. Submitted as applicant type Individual; purpose Reproduction and Adaptation; languages English and French (ISED's own versions); Electronic only; Non-commercial; 1 electronic edition; price 0.00 CAD. Work scope: Basic Qualification Question Bank for Amateur Radio Operator Certificate Examinations (15 July 2025), year 2025, electronic delimited TXT (amat_basic_quest.zip) and PDF, EN/FR, URL https://www.ised-isde.canada.ca/site/amateur-radio-operator-certificate-services/en/downloads; materials Whole Work, Text, Database. Additional details requested the same permission for the Advanced bank (amat_adv_quest.zip and EN/FR PDFs, current edition and future revisions), publishing question text in the app's public source code, future revisions, and stated the app is always free/open source and collects no data. Not requested: reference sheets/reference PDFs, commercial use, revision, or translation. No confirmation/reference number has been reported; AC #2/#3 remain unchecked until written permission exists.

TASK-87 2026-11-03: owner steps and evidence format for this task are indexed in docs/release/owner-gates.md (Sitting 1: owner decisions; AC#2-#3 permission record). The guide restates and links these criteria without changing them.

Owner update 2026-11-03: "Please push. ISED is done." Treat this as confirmation that ISED permission has been obtained and explicit authorization for the requested new App Store-eligible TestFlight build, not App Store submission. Receipt is no longer an unanswered owner question. The reference number, permission date and exact granted scope were not provided in this message, so do not invent them or mark the documentation criteria complete. Release-candidate and other distribution gates remain separate.

Owner decision 2026-12-13 UTC (decision-1; conversation began 2026-12-12 local), recorded by TASK-102: OWNER ATTESTATION. The owner attests that ISED permission was obtained and asked that it be accepted without further proof. The reference number, permission date, exact scope and evidence location were NOT supplied; none is recorded and none was invented. Original AC #2 (record reference number, date and scope in docs/content-licensing.md) and AC #3 (recorded scope explicitly covers bundling verbatim EN/FR question text) were NOT performed and are superseded by the owner decision; they were not checked. This is not a written-permission record and does not establish scope for the official reference sheet, the Advanced bank, public release or any artifact. The executable gate (scripts/check-release-permission.mjs, run by deploy-web.yml) and the permission-record table are unchanged and still fail closed: deployment remains technically blocked until TASK-103 reconciles the gate. Closing this task does not enable deployment, publication or distribution.

TASK-102 review fix 2026-12-13: AC #3 is checked only as a recorded fact that the original scope criterion is superseded and not satisfied; a 3/3 count on mirrors does not mean the original criteria passed. The attestation is accepted as sufficient for the old proof requirement and is not new permission metadata; decision 2A, the public-release gate prose and the reference-sheet condition remain open under TASK-103. AC renumbering map: docs/release/readiness.md.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Closed on OWNER ATTESTATION (decision-1, 2026-12-13): the owner confirms ISED permission was obtained and accepts it without a reference number, date or scope. Nothing about the permission details is recorded or invented; the original written-record criteria are superseded, not satisfied. Dated notes were added to docs/content-licensing.md, docs/release/owner-gates.md, docs/release/release-checklist.md, docs/release/web-deploy.md, docs/release/app-store/submission-notes.md and the new docs/release/readiness.md. The executable permission gate is unchanged and still fails closed; TASK-103 tracks reconciling it, and deployment stays technically blocked until then.
<!-- SECTION:FINAL_SUMMARY:END -->
