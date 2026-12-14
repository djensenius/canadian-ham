---
id: TASK-96.2.2
title: Clarify three independent B-001 distractor rationales
status: Done
assignee:
  - '@worker'
created_date: '2026-12-13T22:51:53Z'
updated_date: '2026-12-14T02:24:15Z'
labels:
  - content
milestone: m-2
dependencies: []
parent_task_id: TASK-96.2
priority: medium
type: bug
ordinal: 210000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Read-only full B-001 distractor review identified three narrow misleading rationale passages: B-001-022-005 sourceIndex2 can imply interpreter accompaniment is an allowed accommodation; B-001-013-006 sourceIndex1 can imply a shorter-than-maximum identification interval violates the rule; B-001-007-007 sourceIndex2 calls a prohibition too broad instead of too restrictive. Correct only these original rationale sentences using existing official question context and current-main explanation facts. No pending M1 heading/anchor or new primary-source factual scope is needed. Parent TASK96.2 retains M1/full-review dependency and is not declared complete.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Verify and minimally correct only the three named original English distractor sentences, preserving the supported oral-exam condition, shorter allowed maximum interval distinction, and allowance of non-secret procedural signals.
- [x] #2 Official quoted option/question text, indices, IDs, body.fr=null, metadata/citations, hints, lesson links/anchors, generated/source banks remain unchanged; no new numerical or legal authority claim is introduced.
- [x] #3 Explanation/verbatim-option/schema/import/link and relevant Node/web checks pass, with independent rationale/accuracy review and no parent M1/full-review completion claim.
- [x] #4 Normal CI/Copilot/affected-platform merge-batch requirements remain, manual QA is nonblocking, and no automated test/audit/helper is weakened or bypassed.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Verify the three named distractor sentences against the official question/options and the merged L-001-01/02/03 lesson facts. 2. Replace only the note body after each quoted option: 022-005 si2 (oral exam after written failure is a supported accommodation, true statement, no interpreter framing), 013-006 si1 (shorter than maximum, allowed, not longest), 007-007 si2 (blanket ban too restrictive; quoted monitoring reason untouched). 3. Run an out-of-checkout raw-text/metadata/verbatim-quote protection script. 4. Run explanations, hints, links, schemas, import:check, typecheck, pnpm test, build:web and URL/CSP checks once. 5. Check proven AC1/AC2 only; leave AC3/AC4 for independent review and merge batch.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Content commit b3a982f692e8ed09bebb87115f1733304b6e822e changes only the note body after the quoted option in three files. 022-005 si2 now says oral delivery is a supported accommodation for this candidate after a written-exam failure, so the statement is true and not the exception; the interpreter framing is removed and no new legal claim is added. 013-006 si1 now says 20 minutes is shorter than the maximum, so identifying that often is allowed but is not the longest interval. Its hint is unchanged. 007-007 si2 now says a blanket ban is too restrictive; the quoted official monitoring reason is untouched. Facts match L-001-01 (oral delivery after written failure), L-001-03 (30-minute maximum) and L-001-02 (non-secret signals). Protection script /tmp/task-96.2.2/protect.mjs (outside the checkout) passed: each raw file differs from base 07330115 only by the one passage; quotes match the official options verbatim; IDs, sourceIndex values, body.fr=null and citations are identical; the new text has no digits; generated/source banks, hints, lessons, quizzes, apps, packages and scripts are unchanged. Passed: check:explanations (984/984, 2952 notes), check:hints plus self-test, check:links, check:schemas (61), import:check, typecheck, pnpm test, build:web plus reference-sheet gate, and the dist URL/CSP audit. Offline frozen install; no lockfile change. No Apple checks: data-only. AC3 still needs independent review and AC4 the merge batch. Parent TASK-96.2 (M1/full review) stays open.

Independent full review APPROVE WITH NOTES on84f2916d30f9cebf4abda89dada46670fdbd0169, all1-page log/diff/content-show outputs read, officialTXT/question/option context and existinglessonfacts checked. Three originalrationalechanges correct and outsidefields/quotes/metadatafrnull/IDs/citations/hints/anchors/banks unchanged. AC3 supported byvalidators+review. Low sibling013006si2 wording outsideexactscope remains accurate and notchanged; no claim fullB001reviewDone. Correction to workercheck-rationale: content-swift/Appleapps do load/parse bundled explanations (all5targets); noSwiftcheckduringiteration is scopepolicy, not absenceofparsing. Fullaffectedplatformbatch qualification stillrequired/AC4unchecked; no manualQA prerequisite or claimedrelease. Checks include explanations984/2952,hints/schema61/import/typecheck/pnpmtest253+127+23+314/buildwebURLCSP/links; no source/app/test/helper changes.

Approved frozen two-PR content batch7d48bf65cd8003f54c4fa6193e3a97e08aee2935 frommain07330115: order1476=ca57d11d0f567af27931ee4b4bd7a2862daa3228 then1478=5a5698c552b6fe71379dbbcc6968045d42707c01; exactheadCI/Copilot/internalapprovalgreen. Full5platforms once serial under standardmerge-batchpolicy, iOSfirst; nofigure/title scopechange, no1472helddata, no manualQA prerequisite. Currenttasknotesonlybeyondsourcepins, no codeupdateswhilequalification. AC4remainsuncheckeduntilresultsreviewed.

QUALIFYING batch7d48bf65 (1476+1478only,1472absent) passed all5fullplatforms once serially: iOS425PASS+3existingSKIP/428,mac226,tv26,vision19,watch56passes,0failed/expected.755leafcases reconcile; DarwincontentSwift27XCTest passedfresh. Independent evidence review APPROVE WITH NOTES, all3diffpages/private summaries/compactlist checked, nohigh/medium. Eachlane DID waitsharedlock (correcting report no-queue claim); ownerdevices deleted, unrelatedshutdowniPad disappearance actorunknown/noowncommandtargeted. Publicpost-run simctl diagnosticwarning accepted afterfullresultreconciliation, notretried. Current exactcodepins unchanged, fullpertest755listinPRbody; precise durations/commands/results retained privately /Users/david/rationale-hints-qualification-20261213-qw7a0F. No historicalauditfix/hardware/manual/RC/legal/releaseclaim. AC4 supported by reviewedqualification and existingexactheadCI/Copilot; finalmetadataCIstillnormalgate.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Clarified exactly3originalB001distractor rationales, preserving officialquotes/indices/metadata/frnull/citations/hints/anchors. Independentcontentreview and content/web validators passed. Combined1476+1478frozenbatch7d48bf65 passed full5platforms with755total752PASS3unchangedSKIP/0FAIL and freshDarwin27tests; independentevidencereview approved, fullresults recorded. ManualQA nonblocking; parent96.2/M1/fullreview staysopen,1472heldseparately. Noaudit/test/helperweakening, source/releaseauthorizationfalseclaims. Readyfornormal finalmetadataCI/sourcecomparison andmerge inqualifiedorder.
<!-- SECTION:FINAL_SUMMARY:END -->
