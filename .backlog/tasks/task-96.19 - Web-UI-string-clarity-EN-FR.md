---
id: TASK-96.19
title: Web UI string clarity (EN/FR)
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:41:07Z'
updated_date: '2026-12-08T05:50:16Z'
labels:
  - web
  - content
dependencies: []
parent_task_id: TASK-96
ordinal: 198000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner request 2026-12-07 (TASK-96): review original web UI text (apps/web/src/lib/i18n.ts and component literals) for clarity and consistency. Official ISED text stays verbatim.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 All English and French web UI strings are reviewed; unclear, inconsistent or awkward wording is fixed and terms match the Apple app
- [ ] #2 French follows docs/french-style.md
- [ ] #3 pnpm typecheck, pnpm test and pnpm build:web pass, and the URL/CSP audit passes
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Audit every EN/FR entry in apps/web/src/lib/i18n.ts plus literals in main.tsx, App.tsx, components and morse sections against docs/french-style.md and Apple Localizable.xcstrings terms.
2. Fix unclear/awkward wording, developer jargon (route, bundled, Leitner, sourceIndex), French grammar/NBSP gaps and 0/1/many plurals with small en/fr plural helpers; keep keys, interpolation arguments, official ISED text, legal footer/attribution English fallback and persisted values unchanged.
3. Correct referenceSheetNote/aboutReferenceSheetSource: RIC-1 s7.2 permits the Basic sheet but does not promise it is provided; keep licensing/distribution sentence.
4. Localize the startup Suspense fallback via a small startup-language helper (stored override, else browser locales) and add a localized summary (with lang=en details in French) for import validation errors without changing validator semantics.
5. Update affected tests and add focused i18n/startup tests; validation deferred until the coordinator says the quiet figure runner has finished.
<!-- SECTION:PLAN:END -->
