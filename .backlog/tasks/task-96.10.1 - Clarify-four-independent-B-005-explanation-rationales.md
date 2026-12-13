---
id: TASK-96.10.1
title: Clarify four independent B-005 explanation rationales
status: To Do
assignee: []
created_date: '2026-12-13T14:55:30Z'
labels:
  - content
milestone: m-2
dependencies: []
parent_task_id: TASK-96.10
priority: medium
type: bug
ordinal: 209000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Read-only TASK-96.10 discovery identified four narrow English explanation issues in B-005-011-010, B-005-011-003, B-005-001-011 and B-005-009-006. Correct those self-contained material/transformer/unit/capacitance rationales without touching hints or lesson links. This child uses only current main content: PR1286 does not modify content/explanations/b-005, and no pending M5 wording or anchors are needed. Parent TASK-96.10 retains its M5 dependency for the complete explanation/hint/anchor review; this child does not claim that whole review done.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Verify and correct only the four identified English rationale passages using the official question/options as unchanged context: aluminum magnetism, transformer current/power, millihenry scale and capacitance as charge per volt.
- [ ] #2 Official quoted question/answer text, sourceIndex pairing, body.fr null state, IDs, metadata, hints, lesson links/anchors, generated banks and source artifacts remain byte-for-byte unchanged outside those original rationale passages.
- [ ] #3 Content schemas, explanation/verbatim-option checks, import check, relevant tests and link checks pass, with independent review of electrical/mathematical accuracy and no unsupported factual or scope claim.
- [ ] #4 Normal CI/Copilot and any affected-platform merge-batch requirements remain; manual testing does not block this independent engineering fix, and parent M5/full-review completion is not falsely claimed.
<!-- AC:END -->
