---
id: TASK-96.10.2
title: Clarify equal-resistor and decibel-step hints in B005
status: Done
assignee:
  - '@worker'
created_date: '2026-12-13T22:58:12Z'
updated_date: '2026-12-14T02:24:18Z'
labels:
  - content
  - hints
milestone: m-2
dependencies: []
parent_task_id: TASK-96.10
priority: medium
type: bug
ordinal: 210000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
TASK96.10 discovery found four current-main hint precision issues: B005006007 implies summed series ratings for arbitrary parts rather than equal resistors, and B005008003/009/010 use non-equivalent basic steps versus petits pas in EN/FR. Correct only these four existing hint passages with neutral method-level guidance and unchanged lesson links. No pending M5 wording or new anchors are needed; parent96.10 keeps its M5/full-review dependency and held four-explanation PR1472 remains separate.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 Verify the equal-resistor/series-rating context and minimally qualify the B005006007 EN/FR hint so the rule is not generalized to unequal resistor ratings or values.
- [x] #2 The three dB-step hints use equivalent precise doubling/halving terminology in EN/FR, remain method-level guidance, and do not name or eliminate options or reveal the keyed answer.
- [x] #3 Official text/indices/banks, IDs/metadata, hint ladder counts, single-level reasons and all lesson links/anchors stay unchanged; no parent M5/full-review completion claim.
- [x] #4 Hints/explanation/schema/import/link/relevant Node checks and Darwin content-swift tests pass with independent EN/FR/math review; normal CI/Copilot/affected-platform batch remains and no manualQA prerequisite or audit/test weakening is introduced.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Verify the four current hint files, official question/options and L-005-03/L-005-04 lesson context (equal-resistor rating rule; dB shortcut table).
2. B-005-006-007 level 2 EN/FR: keep series resistances additive but restrict summed wattage ratings to equal parts.
3. B-005-008-003/009/010 levels 1-2 EN/FR: replace basic/petits pas wording with equivalent steps-that-double/halve-power terminology; drop stated step counts so the learner must recall dB per doubling/halving (no 3 dB statement, which would answer B-005-008-001/002/007).
4. Self-test all 4 options per item; confirm only hint text fields changed (IDs, status, lessonLink, referenceSheetSection, singleLevelReason/ladder counts unchanged).
5. Run check:hints (+self-test), explanations, schemas, import:check, links, lesson coverage, typecheck, pnpm test, build:web + URL/CSP audit as applicable, and Darwin content-swift swift test.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Content commit d741755f2e2b65ab9c432ffb5ec07bf3e93052ba changes exactly four hint files (hint en/fr text only). Verified context: L-005-03 "Power ratings and heat" states N equal resistors (series or parallel) dissipate N x one rating only with even sharing; L-005-04 "Decibels as power ratios" table (+/-3 dB ~ x2 / 1/2). B-005-006-007 L2 EN/FR: series resistances still add; ratings add only when the parts are equal (all four options use equal parts; A 4x200 ohm 2 W parallel = 50 ohms/8 W is the only option passing both checks, unchanged elimination dynamics). B-005-008-003/009/010 L1/L2 EN/FR: replaced "basic ... steps"/"petits pas"/"étapes de doublement de base" with "steps that each double/halve the power" / "étapes répétées qui doublent chacune / réduisent chacune de moitié la puissance"; L2 now follows the accepted B-002-006-008 pattern (recall dB per doubling/halving, count, apply) and no longer states the step count (two/three), so learners must recall the dB step themselves. "3 dB" deliberately not stated: it is the keyed answer of B-005-008-001/007 and the stem of B-005-008-002. Only stem numbers (2 W, 100 W) appear. Residual for independent review: the doubling/halving method itself excludes non-power-of-two options (008-003 x3/x1.5; 008-010 17/33; 008-009 leaves 16 as the only 2 W x 2^n option); this was already true of the prior hints and the README exempts method hints from the option self-test, but reviewer should confirm. Field check: IDs, bankId, status, lessonLink (L-005-03#power-ratings-and-heat; L-005-04#decibels-as-power-ratios), referenceSheetSection, licenseClass, 2-level ladders unchanged; no singleLevelReason present before or after. Checks passed: check:hints (984 files), check:hints:self-test, check:explanations (984/2952), check:schemas (61), import:check, check:links, lesson coverage 100/100, typecheck, pnpm test (content-tools 253, morse 23, calculator 127, web 314), build:web + audit:urls, Darwin content-swift swift test 27/27 (ContentLibraryTests 17, MarkdownLessonContentTests 10). Frozen offline pnpm install, no lockfile change. No Apple xbuild lanes run. AC2 left for independent EN/FR/math review; AC4 pending independent review, CI/Copilot and affected-platform batch (hints bundled by CanadianHam iOS/macOS, CanadianHamTV, CanadianHamVision per project.yml).

Independent full review APPROVE WITH NOTES on13e0578a075ba35aaff47415d45125cd2e651dda, complete1-page log/diff and actualofficialcontext/lessonfacts checked, no high/medium findings. Coordinator explicitly accepts method-level doubling/halving guidance under READMEexception: learner mustrecall/applythemethod, stepcount/3dB/keyedvalue/options are notprovided; indirectmethodelimination isnotdirectanswer disclosure. ExistingFrenchreduction-de-moitie phrasing retainedforwithin-fileconsistency, B002terminologyharmonizationoutsidecurrentdiff. Equalresistorqualifiercorrect, allmetadata/links/countspreserved. AC2supported; Node/hints/Darwincontent-swift27tests pass withindependentreview; AC4remainsuncheckedbecauseCI/Copilot/fullbatchnotyetqualified. Watchdoesnotbundlehints,butsharedfullbatchplatformscopewillbedeterminedconservativelywithoutfalsemanualpass. ParentM5fullreview/1472holdunchanged.

Approved batch7d48bf65 source order1476thenTHISPR1478 (not1477), both exactheadCI/Copilot/internalapproved, held1472excluded. Full5platforms once becausecombinedB001explanationsbundleeveryapp; nofigure/title/Applecodechanges ormanualQA gate. DarwincontentSwiftnewcombinedinputsvalidated, unchangedlocalizationevidencekept. AC4pendingreviewedqualification; no productsourcechangeafterpins.

QUALIFYING7d48bf65 batch1476+1478only passed iOS425PASS3existingSKIP/428,mac226,tv26,vision19,watch56:755cases752passes0fail/expected; freshDarwincontentSwift27passed. Allfullleafcounts/identifiers reconcile, independentreviewAPPROVEWITHNOTESall3diffpages checked,nohigh/medium. Eachlaneinitialsharedlockwait corrected; noextraAppletestafterpins, nohistoricalCode56fix/1472causalclaim. FullresultlistinPRbody, durations/commands/xcresults/privatewarnings retained /Users/david/rationale-hints-qualification-20261213-qw7a0F. Ownedsimsdeleted; unrelatediPadlossactorunknownnoowncommandtargeted. Ancillarydiagnosticwarningnotretried/zero-testpass. AC4supported; codeunchangedafterpins, finalmetadataCI/normalmergegate follows. ParentM5/fullreviewopen; no manual/hardware/RC/legalreleaseclaim.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Improved only4B005EN/FRhints: equalresistorseriesratingqualification and consistentneutral doubling/halvingmethod requiring learnerapplication, nohandedstepcount/keyedresult. Allmetadata/counts/links/anchors/officialbanks unchanged; parentM5/fullreviewnotdone. Independentreview/content/Node/Darwinchecks passed. Frozen1476+1478batch7d48bf65 full5platforms755cases752PASS3existingSKIP0FAIL, independentevidencereview approved, completepertestresults recorded. Noauditweakening/manualQAblock/hardware/legal/RC/releaseclaim; normalfinalCI/merges remain.
<!-- SECTION:FINAL_SUMMARY:END -->
