---
id: TASK-96.20
title: Correct bilingual answer-choice identity mapping
status: To Do
assignee: []
created_date: '2026-12-09T04:32:51Z'
updated_date: '2026-12-09T04:35:59Z'
labels: []
dependencies: []
parent_task_id: TASK-96
type: bug
ordinal: 199000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Owner authorized investigation and correction after B-004-003-009 exposed swapped French distractors: official English indexes 2 and 3 pair Collector/La source and Source/Le collecteur. English fallback explanations appear under the wrong French choice on web and Apple. The import model pairs languages by source position; the extent across the active bank, effects on scoring, shuffling and persisted answers require investigation. Preserve official question and answer text and existing offline/privacy guarantees.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [ ] #1 Audit the active Basic and Advanced banks for bilingual answer-order mismatches and document verified affected questions and any scoring or saved-answer impact.
- [ ] #2 French and English choices, correctness and explanation notes correspond to the same semantic answer on every affected app surface without altering official text.
- [ ] #3 Investigate ambiguous historical answer identities and obtain the owner decision before changing their presentation or interpretation; validate selected compatibility handling.
- [ ] #4 Focused regression tests cover affected real questions on web and relevant Apple surfaces, including incorrect distractors and correct-answer scoring.
- [ ] #5 All affected content, schema, web and Apple targeted checks pass, and required full platform suites are selected by target membership in the merge batch.
<!-- AC:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
Owner decision: audit both Basic and Advanced banks for bilingual option identity mismatches. Legacy saved attempts do not record answer language; investigate the evidence and propose a treatment to the owner before choosing one. Do not claim reconstruction of ambiguous historical choices.
<!-- SECTION:NOTES:END -->
