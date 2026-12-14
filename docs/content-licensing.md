# Content licensing and attribution plan

This document defines how `canadian-ham` separates official ISED data from original project content and how it records permission, attribution, and disclaimers.

> **Owner decisions 2026-12-13 ([readiness](release/readiness.md); Backlog `decision-1`, applied by `decision-2` in TASK-103).** Superseded: (1) the "pending / awaiting ISED's reply / no confirmation" wording and the requirement that the owner prove the permission with a reference number, date and scope: the owner attests that ISED permission was obtained, and that attestation is accepted as sufficient for the old proof gate without further proof; (2) the history-purge (TASK-1.8, canceled; history is kept and the out-of-scope reference PDFs staying in it is an owner-accepted risk) and manual device-check requirements; (3) statements that the repository is currently private (the TASK-1.7 notes record GitHub reporting it public on 2026-11-03; agents still must not change visibility). The OWNER ATTESTATION is not new permission metadata and not a written-permission record: no reference number, permission date, exact scope or evidence location was supplied, none is recorded, and none may be invented. The [permission record](#permission-record) uses the `owner-attestation` basis and says "Not supplied by owner" / "Not established by attestation" for everything the attestation does not supply. **Still in force:** the [public-release gate](#public-release-gate) (now a release review, below); public release, public web deployment, external TestFlight, App Store submission, repository visibility changes and uploads each need their own explicit owner authorization; decision 2A is an internal-TestFlight exception only; the official reference sheet stays excluded from public/default web and Apple builds (`OFFICIAL_REFERENCE_SHEET` build-switch rules unchanged) unless the owner separately and explicitly decides otherwise. The attestation does not establish reference-sheet, Advanced-bank or public-distribution scope. `scripts/check-release-permission.mjs` accepts the attestation basis but still fails closed on the live record because "Release review status" is Blocked (see [Permission record](#permission-record)). The rest of this page is current except where this note says otherwise; the dated request narrative is historical.

The ISED permission request was submitted on 2026-10-02 at 08:34 local time through ISED's online Apply for Crown Copyright Clearance form and was recorded as awaiting ISED's reply; no confirmation or reference number was reported to the project (historical: see the owner attestation above). The request used purpose Reproduction and Adaptation, languages English and French using ISED's own versions, Electronic-only format, Non-commercial end use, one electronic edition, and price 0.00 CAD. The requested scope covers the Basic 2025 question bank (delimited TXT and EN/FR PDF), the Advanced bank (delimited TXT and EN/FR PDFs, current edition and future revisions), electronic app data with shuffled choices, publication of the question text in the app's public source code, and future ISED bank revisions; it explicitly did not request reference sheets/reference PDFs, commercial use, revision, or translation. Task-1.1 closed on the owner attestation of 2026-12-13: no written ISED permission record, reference number, date or scope exists in this repository, and none may be invented.

Owner decision 2026-10-12 (2A): for internal TestFlight builds only, the app may use the official ISED English exam reference sheet in the in-exam reference panel under the same interim risk basis used for the official question bank: private repository, non-commercial internal distribution to App Store Connect team members only, unmodified ISED material, attribution/disclaimer, offline use, and no data collection. This does not expand the original permission request; a follow-up request must ask ISED to add the reference sheets in English and French. Coordinator application of decision-1 under TASK-103 (`decision-2`; not a new owner decision): 2A stays an internal-TestFlight exception only. The official sheet is optional content, excluded from public/default web and Apple builds, so this condition is read as applying only to a public artifact that includes the sheet: that needs written ISED permission whose scope covers the sheet and a separate explicit owner decision. The attestation does not establish sheet coverage. Only the English reference sheets exist in our sources today. The fallback remains the original project study sheet at `content/reference-sheet/basic.md`.

The repository was private while permission was pending; GitHub has since reported it public (TASK-1.7 notes), and agents still must not change visibility. ISED's published terms allow reproduction for personal, non-commercial purposes without permission, including the [general terms and conditions](https://ised-isde.canada.ca/site/ised/en/terms-and-conditions) and [copyright written permission guidance](https://www.ised-isde.canada.ca/site/ised/en/copyright-written-permission). The owner has approved committing official ISED source artifacts and using the owner-approved internal-TestFlight exception for private, non-public development under the interim policy below as the owner's risk decision, not as legal advice. Public exposure or distribution does not fit that interim rationale and stays behind the [public-release gate](#public-release-gate).

Related documents:

- [exam facts](exam-facts.md)
- [requirements](requirements.md)
- [architecture](architecture.md)
- [privacy](privacy.md)

## Permission record

The record is an owner attestation (decision-1, 2026-12-13), not written permission. The `Permission basis` and `Owner attestation` rows and the exact `Not supplied by owner` / `Not established by attestation` values are enforced by `scripts/check-release-permission.mjs`; edit this table only through a reviewed change.

| Field | Value |
|---|---|
| Permission holder | Owner / project maintainer |
| Permission basis | owner-attestation |
| Owner attestation | attested by: Owner / project maintainer; decision: decision-1; decision date: 2026-12-13; statement: The owner attests that ISED permission was obtained and asks that it be accepted without further proof. |
| Request status | Owner attestation accepted (decision-1); no written ISED permission record exists in this repository. |
| ISED reference number | Not supplied by owner |
| Permission date | Not supplied by owner |
| Permission scope | Not supplied by owner |
| Covered source artifacts | Not established by attestation |
| Covers verbatim question text as app data | Not established by attestation |
| Covers official reference sheet in app tools | Not established by attestation |
| Storage location for permission evidence | Not supplied by owner |
| Release review status | Blocked until the TASK-1.6 release-candidate pass, the repository-history and release-artifact review, and the owner's explicit approval of each named release action are recorded here in the form `Cleared on YYYY-MM-DD for: <action>[, <action>]`; the owner attestation does not clear this review |

How the checker reads this record:

- `Permission basis` is `written-permission` (the original path: a granted status, ISED reference number, ISO permission date, scope, covered artifacts, app-data coverage `yes` and an evidence location, each a genuine value: blank values, `pending`/`TBD`-style words and the attestation placeholders `Not supplied by owner` / `Not established by attestation` (in any case or spacing), and equivalents such as `Unknown`, `N/A` or `Not provided`, never count as recorded; ordinary words such as "supplied by ISED" or "as specified in the letter" are fine. Written metadata must be plain visible text: a value containing a Unicode default-ignorable code point (zero-width characters, byte-order mark, soft hyphen, variation selectors, fillers), a format character (bidi or tag controls), a control character other than a tab, a line or paragraph separator, or a private-use, unassigned or surrogate code point is rejected as a whole before any word matching; the checker does not clean or repair it, so text copied with hidden format controls must be cleaned by the editor. Visible accented and combining-mark letters (EN/FR), punctuation, ordinary spaces, tabs and no-break spaces are fine. The placeholder filter after that is best-effort only: it does not detect lookalike letters from other scripts or verify that text is natural language, and a real written-permission record still needs a human review of the actual metadata; a record with no basis row is read this way) or `owner-attestation`. Any other value, a duplicate row, or an `Owner attestation` row on a written-permission record fails.
- An `owner-attestation` record needs the `Owner attestation` row, `Permission holder` and `Request status` to match, character for character, an accepted owner attestation pinned in the checker (currently decision-1, 2026-12-13, with the statement and status shown above). A reworded, extended, conditional or negated statement, or any text appended to the status, fails; so does any parsed data row outside this table (including case or spacing variants of its names). The checker reads only lines under `## Permission record` that start with `|`. It skips a line whose first cell is `Field` (any letter case, whatever the value), a line whose first cell is only hyphens, and a line with a single cell. Every other such line is a field: the first cell is the name, the remaining cells (re-joined with ` | `) are the value, and a repeated name is rejected. Text outside those lines is not read. The decision date is the date of the owner decision, never an ISED permission date. Accepting another attestation needs a reviewed change to the checker.
- In that record, reference number, permission date, permission scope and evidence location must be exactly `Not supplied by owner`; covered artifacts, app-data coverage and official-sheet coverage must be exactly `Not established by attestation`; and `Request status` must be exactly the accepted status. Invented values, claimed coverage, extra rows and missing rows fail.
- `Release review status` is independent of the basis. In an `owner-attestation` record it must be exactly `Cleared on YYYY-MM-DD for: <action>[, <action>]`: a real calendar date and distinct actions from `web-deploy`, `repository-public`, `external-testflight`, `app-store-submission`. The checker is run with an action (default `web-deploy`, the only caller being `deploy-web.yml`; `--action <name>` selects another) and fails unless the review names it, so a clearance for one action does not open the gate for another. `Cleared`, `Cleared-ish`, `Cleared on 2027-01-15 against the recorded scope`, trailing exceptions, unknown actions and impossible dates all fail. A `written-permission` record keeps the original looser predicate (starts with `Cleared`, no blocking, pending or negating words) and is not action-bound; it is legacy and not used by the live record. The live record is Blocked, so `node scripts/check-release-permission.mjs` exits 1 until release qualification is recorded. A passing check is a prerequisite only: the owner's explicit approval of the specific action, and every other gate, still apply, and it authorizes no deployment, upload, submission or visibility change.

Historical request details (not permission; kept as evidence of what was asked):

- Original question-bank request drafted (2026-09-28 owner decision); sent 2026-10-02 (ISED online Crown copyright clearance form, 08:34). Requested scope: 2025 Basic question bank delimited TXT and EN/FR PDF; Advanced bank delimited TXT and EN/FR PDFs (current edition and future revisions); purpose Reproduction and Adaptation; non-commercial; electronic app data (the form's material details described verbatim text stored as structured data with answer choices in random order and questions grouped by topic); publication of question text in public source code; future ISED bank revisions. Explicitly not requested: reference sheets/reference PDFs, commercial use, revision, or translation.
- Reference-sheet follow-up: owner decision 2026-10-12 (2A); draft in [release/ised-reference-sheet-request.md](release/ised-reference-sheet-request.md); it asked ISED to add the `Reference Material for Amateur Radio Exam – Basic Qualification` reference sheets in English and French, if ISED has an official French version. No ISED answer is recorded.

Do not infer permission scope beyond what the owner attested, which is only that permission was obtained. The attestation does not establish that the scope covers the Advanced bank, the official reference sheet, public release or any release artifact; those are not claimed anywhere in this repository. The owner is not asked for a reference number, date, scope or other proof. Vendoring and the owner-approved reference-sheet use remain allowed for private, non-public development under the [interim private-development policy](#interim-private-development-policy) (including its internal-TestFlight exception); publication and distribution stay behind the [public-release gate](#public-release-gate). The project-owned fallback is `content/reference-sheet/basic.md`.

## Interim private-development policy

While the repository is private and no outside collaborators are added, the project may commit official ISED artifacts needed for development under these versioned source directories:

- `content/sources/ised/basic-2025-07-15/` for:
  - the Basic 2025 delimited TXT;
  - `readme_basic.txt` and `lisezmoi_base.txt` from the Basic 2025 question-bank ZIP;
  - the Basic 2025 question-bank PDF;
  - the English Basic 2025 reference PDFs, either in the same directory or in a documented reference subfolder under that directory; only the unlabelled exam-version PDF may be used in app tools, and only for owner-approved internal TestFlight builds; written ISED permission covering the sheet would be needed before any public artifact includes it.
- `content/sources/ised/advanced-<title-page-date>/` for verbatim Advanced question-bank source files from ISED, including the delimited TXT/ZIP companion files and English/French PDFs named in the permission request. Use the official title-page date once verified for the directory suffix, record the source URLs, and do not make an Advanced bank active in the apps until separate app support is implemented.

These files must be stored verbatim, with SHA-256 checksums recorded in the source manifest, and with the attribution and disclaimer in this document kept in place. The files must not be edited, reformatted, or mixed into original lesson or explanation content.

ISED's non-commercial reproduction conditions include:

- exercising due diligence in ensuring the accuracy of the materials reproduced;
- identifying ISED as the source department and identifying the source work by title;
- not representing the reproduction as an official version or as having been made in affiliation with or endorsed by the Government of Canada.

This interim policy is the owner's risk decision and is not legal advice. This policy does not allow making the repository public, deploying the web app publicly, distributing Apple builds, adding outside collaborators, or any other redistribution. The one exception is internal TestFlight builds uploaded to App Store Connect and installable only by the owner's App Store Connect team members (see [TestFlight runbook](release/testflight.md)); under owner decision 2026-10-12 (2A), that internal-TestFlight exception may include the unmodified English ISED exam reference sheet in the in-exam reference panel on the same interim risk basis as the official question bank. External testers, public TestFlight links, App Store submission, and task-1.7/T-009 public release stay behind the gate below.

## Public-release gate

For release-day execution, use the consolidated [release checklist](release/release-checklist.md#gates) alongside this gate.

Per owner decision 2026-12-13 (decision-1), as applied by the coordinator in `decision-2` under TASK-103 (an implementation of decision-1, not a new owner decision): the owner's attestation that ISED permission was obtained satisfies the old proof requirement (reference number, date, scope) for this gate, and the owner is not asked for new proof. It is not written permission and does not establish what the permission covers, so this gate is now a release review, not a request for more proof. All of the following actions stay blocked until the "Release review status" row in the [permission record](#permission-record) is recorded as Cleared, in the form `Cleared on YYYY-MM-DD for: <action>[, <action>]` naming the approved action, which needs the TASK-1.6 release-candidate pass, the history and artifact review below, and the owner's separate, explicit approval of that action:

- making the GitHub repository public or adding outside collaborators (agents must not change visibility; GitHub already reports the repository public, see the TASK-1.7 notes);
- deploying the web app anywhere publicly reachable;
- TestFlight external testing or App Store submission;
- any other redistribution of ISED artifacts, normalized ISED data, or app bundles containing them.

Official reference sheet: decision 2A is an internal-TestFlight exception, not public authorization. The official sheet stays excluded from public/default web and Apple builds (`OFFICIAL_REFERENCE_SHEET` build-switch rules unchanged) unless the owner separately and explicitly decides otherwise. This document reads the 2A condition (written ISED permission covering the sheet) as applying to artifacts that include the sheet, so while a public artifact omits it (verified by the exclusion checks in the [implementation gate](#official-sheet-implementation-gate-task-444)) no proof is demanded for an absent sheet; this is the coordinator's application of decision-1, not a new owner authorization of any public action; the project-owned fallback `content/reference-sheet/basic.md` stays the public sheet. If a public artifact would include the official sheet, the attestation is not enough: that needs written ISED permission covering the sheet plus a separate explicit owner decision recording what the owner relies on.

Before any public exposure, the release review must verify that the release artifacts contain no ISED material outside the permission the owner relies on, and must record the owner-accepted history risk (repository history stays intact; the out-of-scope English Basic reference PDFs remain in it, decision-1).

If ISED later refuses the permission or states a narrower scope, or the owner decides to publish the official sheet and ISED does not cover it, the recommended contingency is to publish from a fresh public repository with new history containing only files within the recorded permission scope, and to keep the current repository private or archive it privately. This avoids relying on history rewriting to make a previously private repository safe for public release.

Alternative contingency (not authorized: decision-1 canceled the history purge; an owner decision is needed to revive it): use `git filter-repo` to purge already-committed out-of-scope ISED files from this repository history, then force-push rewritten branches and tags. History rewriting does not remove all risk: existing clones, worktrees, forks, and CI caches can retain the old objects, and GitHub may keep cached or unreachable commits and pull-request refs until GitHub Support purges them. Keep any still-needed out-of-scope official source files in a separate private repository or private submodule that is never included in public release history.

## Attribution text

Use this attribution near question-bank acknowledgements, adjusted only after legal/owner review. The owner attestation supplies no permission wording, reference number, date or scope, so any claim beyond "used with permission" needs legal/owner review; do not invent permission details:

> Contains information reproduced from Innovation, Science and Economic Development Canada (ISED) Amateur Radio Operator Certificate Basic Qualification question bank, used with permission. Source materials are available from ISED's Amateur Radio Operator Certificate Services downloads page.

Short form for app settings or about page, subject to the same review:

> ISED Basic question-bank material reproduced with permission. Original lessons and explanations are by the canadian-ham project.

Internal documentation and manifests must not claim that written permission has been granted or cite a reference number, date or scope: the only recorded basis is the owner attestation (decision-1).

Release item (task-1.4): the About screens (web, shared iOS/macOS, tvOS, visionOS) show the status "Draft attribution pending final release review. The project owner confirms that ISED permission was obtained." (TASK-1.4.1). It states only the accepted owner attestation (decision-1): it does not claim written permission, a reference number, date or scope, legal review, localization approval, official-sheet coverage or release authorization. The attribution and disclaimer remain a draft for the final release/legal wording review (TASK-1.4 AC #4), and the legal text stays English-only in the French UI until then.

## Disclaimer

Use this disclaimer in the app/site about page, documentation, and any public release notes that mention ISED material:

> canadian-ham is an independent study tool. It is not affiliated with, sponsored by, or endorsed by the Government of Canada, Innovation, Science and Economic Development Canada (ISED), Radio Amateurs of Canada (RAC), or any accredited examiner.

## Separation of content classes

The repository must keep ISED source data separate from original project content.

| Content class | Location | Rules |
|---|---|---|
| ISED official source artifacts | `content/sources/ised/basic-2025-07-15/`; `content/sources/ised/advanced-<title-page-date>/` | Store the Basic 2025 TXT, Basic 2025 question-bank PDF, English reference PDFs, and approved Advanced source files verbatim with checksums under the interim private-development policy while the repository remains private. Do not edit. Importer and CI jobs may run against the committed TXT files. Only the English exam reference PDF may be used in internal TestFlight app tools under owner decision 2026-10-12 (2A); the training PDF and Advanced PDFs are not shipped in the apps. Public release needs the release review in the [public-release gate](#public-release-gate) to be Cleared; the official reference sheet is excluded from public/default builds. |
| Generated ISED question data | `content/generated/basic-2025-07-15/`; `content/generated/advanced-<title-page-date>/` | Generated from official source. Preserve text verbatim. Include source manifest. Private development may use it; public release needs the release review in the [public-release gate](#public-release-gate) to be Cleared (the attestation does not itself establish scope for bundling verbatim question text as app data). Advanced generated data stays inactive in the apps until separate app support is implemented. |
| Category metadata | `content/categories.json`; `content/categories-advanced.json` | Hand-maintained. English names from verified ISED/RAC materials. French names are ISED's official wording once verified (Basic: CIR-3 §5.1 and the French Amateur Radio Exam Generator; Advanced: CIR-3 §5.3.1–5.3.7 and the French Exam Generator, verified in task-11.10; see `docs/requirements.md`). |
| Original lessons | `content/lessons/` | Original writing by project. May cite ISED question IDs and RBR-4. Must not copy RAC/Coax study-guide text. |
| Original explanations | `content/explanations/` | Original writing by project. Separate from ISED records. Must not copy third-party study guides. |
| Reference material metadata/assets | `content/reference/`; `content/reference-sheet/basic.md` | Private development may track metadata and checksums for the English reference PDFs under the interim policy. The PDFs remain in `content/sources` for provenance; only the unlabelled English exam PDF may be shown in internal TestFlight app tools under owner decision 2026-10-12 (2A). The original project study sheet at `content/reference-sheet/basic.md` remains the fallback. |

## Verbatim ISED question text

Rules:

- Keep ISED question text verbatim.
- Keep ISED answer text verbatim.
- Do not reword questions to make lessons easier.
- Do not correct perceived typos in official text without a documented source update.
- Do not translate English ISED questions into French.
- Use the official ISED French question and answer text from the delimited file.
- If French source text is missing in a future bank, block the import or mark the bank as not ready.

UI may wrap, style, and shuffle answers, but it must not alter official wording. Public release of structured app-data formats with verbatim question text and shuffled choices needs the [public-release gate](#public-release-gate) review to be Cleared; the owner attestation establishes no scope for that use by itself.

## Original lessons and explanations

Original content may:

- Explain concepts in plain language.
- Cite official question IDs.
- Cite RBR-4 and other verified source URLs from [exam-facts.md](exam-facts.md).
- Explain how to use formulas and block diagrams.
- Give original examples that are not copied from third-party study guides.

Original content must not:

- Copy RAC study-guide text.
- Copy Coax Publications study-guide text.
- Copy any third-party study-guide prose, diagrams, examples, or tables without explicit permission.
- Paraphrase third-party study guides so closely that the structure and expression are still derived from them.
- Invent regulatory facts not present in verified sources.

## French content policy

- Use official ISED French question and answer text from the delimited file.
- Do not create project translations of ISED question text.
- French UI may be translated by the project because it is original interface copy, not official ISED question text.
- Keep attribution, disclaimer, and other legal-review footer/About text English-only in the French UI with `lang="en"` / English accessibility-language tagging until the release legal review approves localized legal copy. This avoids presenting unreviewed French drafts as legal wording.
- French category names are open until verified from an official source.
- Only English 2025 Basic reference PDFs exist in our sources. French reference material has not yet been located; do not claim it exists.

## Reference material policy

The English reference material ZIP contains:

- `Reference Material for Amateur Radio Exam Basic EN 2025.pdf`, SHA-256 `e4e6a0ec35d9ccec2732b6c2a950b3ea721f826d44160b54b4e6298e86b93ae9`; source artifact, with the internal-TestFlight exception described below.
- `Reference Material for Amateur Radio Training Basic EN 2025.pdf`, SHA-256 `2e0bf5e30a621852db0bf3c1e3954bbd60f906b19c531d97eab9b35c8f1a831e`; not shipped in the apps.

Rules:

- Label the training version as study aid material.
- Label the unlabelled exam version as reference material that may be used while writing the exam.
- Owner decision 2026-10-12 (2A): internal TestFlight builds may show the unlabelled English exam reference sheet in the practice/mock-exam reference panel, unmodified, attributed, offline, and without data collection, under the same interim risk basis as the official question bank. Do not ship the training PDF in app artifacts.
- Decision 2A is an internal-TestFlight exception only. Public/default builds exclude the official sheet; including it in a public artifact needs written ISED permission covering the sheet and a separate explicit owner decision (see the [public-release gate](#public-release-gate)). The original project fallback is `content/reference-sheet/basic.md`; keep one implementation switch point so builds can fall back to it if needed.
- Only the English sheet exists in our sources. Ask ISED whether an official French version exists before claiming or bundling one.
- Keep checksums in the source manifest.
- Do not recreate ISED diagrams unless permission scope explicitly allows derivative formats.

### Official-sheet implementation gate (TASK-44.4)

`OFFICIAL_REFERENCE_SHEET` is the single opt-in concept for both apps. It controls resource inclusion, not just visibility. The original project study sheet stays bundled and is selectable whenever the official sheet is enabled; it is the sole sheet when the gate is off. Only Basic has this tool on iOS/iPadOS/macOS and web; tvOS/visionOS do not currently have a reference-sheet tool.

- **Apple:** Debug and DebugCloudKit set `-DOFFICIAL_REFERENCE_SHEET`; default Release does not. `scripts/copy-official-reference-sheet.sh` copies the five rendered pages plus English text equivalent only when the compilation condition is present, and removes any stale opted-in resources on every build. The loader is also compile-gated. All four fastlane `beta` lanes default to App Store-eligible packaging without the sheet; only explicit `distribution:false` selects legacy internal-only packaging and passes `OTHER_SWIFT_FLAGS=$(inherited) -DOFFICIAL_REFERENCE_SHEET` under decision 2A (tvOS/visionOS do not copy/use the resources because they have no tool). App Store-eligible/public packaging must not opt in until written permission covers the sheet. Do not copy the internal override into it. Default beta exports remain export-only until TASK-1.7 and TASK-85 allow uploads, even to internal testers; the explicit internal fallback still needs separate owner upload authorization.
- **Web:** local development/tests default on. Production (`pnpm build:web`) defaults off; the Vite virtual module resolves to `null` without importing any official assets/text. `OFFICIAL_REFERENCE_SHEET=YES pnpm build:web` is an explicit **private internal preview only** opt-in; `OFFICIAL_REFERENCE_SHEET=NO` also disables it in development. Offline precaching includes the sheet only in opted-in builds. Public deployment remains prohibited by the permission gate above.
- **Release verification:** run `pnpm test:official-reference-sheet` (also part of `pnpm test`) and `pnpm build:web` without the opt-in. The default web build automatically checks every file in `apps/web/dist`, regardless of name or extension, against the page/transcript SHA-256 values in `content/reference/official-basic-exam/README.md`. It also decodes base64 image data URLs and checks their hashes, while retaining filename and distinctive transcript-text checks. Self-tests cover renamed/hashed/extensionless assets, inline images in JS/CSS, transcript leaks, and clean output containing the original study sheet. This is an exact-byte/content check, not detection of re-encoded images or obfuscated/assembled data URLs. Inspect the unsigned Apple Release app bundle to confirm `official-basic-exam/` is absent. There is no runtime preference that can re-enable absent content. Record permission scope before intentionally changing the public-build default.
- **Provenance:** `content/reference/official-basic-exam/README.md` records source/asset hashes and the offline render command. Pages are unannotated PDF rasterizations; the accessible equivalent preserves the English printed text/formulas, with separate, clearly identified project descriptions of the unlabelled diagrams. The source PDF and training version are not bundled.

## Source update policy

When ISED updates the bank, follow the detailed [content update process](content-update-process.md) as well as the summary below:

1. Follow the re-verification procedure in [exam-facts.md](exam-facts.md).
2. Create a new versioned source directory rather than overwriting the active bank.
3. Confirm private-development handling or the permission the owner relies on covers the new source version before committing it (the owner attestation records no scope, so a new source version needs an explicit owner call).
4. Run importer validation and fixture updates in a dedicated worker branch.
5. Review all changed official text as source updates, not project edits.
6. Update app-visible bank version.
7. Keep legacy bank support out of scope unless separately approved.
8. Complete the [public-release gate](#public-release-gate) before any public exposure or distribution.

## Release checklist

For release-day execution, use the consolidated [release checklist](release/release-checklist.md#content) and keep this source checklist as the licensing authority.

Before any public release:

- The permission record's "Release review status" row is recorded as `Cleared on YYYY-MM-DD for: <action>[, <action>]` naming the approved release action(s) (TASK-1.6 release-candidate pass, history and artifact review, and the owner's explicit approval of the specific action). The owner attestation (decision-1) is accepted for the old proof gate; no reference number, date or scope is expected or may be invented.
- The official reference sheet is absent from every public/default artifact (exclusion checks in the [implementation gate](#official-sheet-implementation-gate-task-444)). Only if a public artifact would include it: written ISED permission covers the sheet and the owner separately and explicitly decides to include it.
- Attribution text appears in web and Apple about/settings surfaces.
- Disclaimer appears in web and Apple about/settings surfaces.
- Source URLs and checksums are recorded.
- Official ISED question text is traceable from normalized JSON back to source records.
- Original lessons and explanations are stored separately from ISED data.
- Review confirms no RAC/Coax study-guide text was copied.
- French question text comes from ISED official source.
- Open licensing questions are either resolved or clearly documented as release blockers.

## Open licensing questions

- Resolved by decision-1 (owner decision 2026-12-13): the permission reference number, date and scope are not requested from the owner and stay "Not supplied by owner". Whether the permission the owner attests covers bundling verbatim question text as app data, the Advanced bank or the official reference sheet is not established; the owner decides separately and explicitly if any of those matter for a release action.
- Informational: ISED's answer to the 2026-10-12 reference-sheet follow-up request is not recorded; it matters only if the owner decides to include the official sheet in a public artifact.
- Verify official French category names before displaying French category headings.
- Locate or get ISED confirmation for an official French 2025 Basic reference sheet before claiming one exists; only English reference PDFs are currently in our sources.

- 2026-10-12 (historical): follow-up request to ISED sent by the owner asking to add the Basic reference sheets (EN and FR) to the permission; no reply is recorded.
