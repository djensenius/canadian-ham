---
id: TASK-107
title: Harden watch-policy lexical handling of Swift regex literals
status: To Do
assignee: []
created_date: '2026-12-13T05:39:57Z'
labels:
  - watchos
  - testing
  - tooling
milestone: m-1
dependencies:
  - TASK-105
priority: low
type: chore
ordinal: 208000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
TASK-105 adds a conservative token guard, not a Swift parser. Its final review noted that Swift regex literals containing quotes, comment delimiters or paired backticks can confuse lexical stripping and hide a later listed modifier. Current watch sources use no regex literals; record this supported-syntax limitation separately instead of claiming universal motion verification.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Document unsupported regex-literal syntax in guard coverage and add isolated fixtures for raw and bare regex cases that could obscure real prohibited calls.
- [ ] #2 Either reject unsupported regex literals conservatively under an explicit documented source contract or handle them lexically without confusing division/comments/strings/raw identifiers, preserving current positive source fixtures.
- [ ] #3 Guard self-tests and live watch source checks pass, CI integration remains additive, and existing app/tests/audits are not weakened or represented as hardware verification.
<!-- AC:END -->
