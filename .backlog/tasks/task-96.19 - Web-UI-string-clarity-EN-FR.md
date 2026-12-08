---
id: TASK-96.19
title: Web UI string clarity (EN/FR)
status: In Progress
assignee:
  - '@copilot-worker'
created_date: '2026-12-08T02:41:07Z'
updated_date: '2026-12-08T05:47:23Z'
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
