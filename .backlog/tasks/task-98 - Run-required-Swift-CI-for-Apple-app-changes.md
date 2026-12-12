---
id: TASK-98
title: Run required Swift CI for Apple app changes
status: Done
assignee:
  - '@copilot-worker'
created_date: '2026-12-12T04:29:52Z'
updated_date: '2026-12-12T04:35:12Z'
labels:
  - ci
  - apple
dependencies: []
references:
  - https://github.com/djensenius/canadian-ham/pull/1292
type: bug
ordinal: 200000
---

## Description

<!-- SECTION:DESCRIPTION:BEGIN -->
Apple app-only changes currently skip Swift package tests even though main requires the job. On #1292 (b4b15e60881d1065d8b676e17958a44f9fb9aa4e), CI run 48013457406 skipped it. Native targets link these Swift packages. Make app changes run the real test job rather than weakening or bypassing the required check. Keep this prerequisite separate from UI copy.
<!-- SECTION:DESCRIPTION:END -->

## Acceptance Criteria
<!-- AC:BEGIN -->
- [x] #1 An apps/apple change, including a nested file deletion or rename, enables the existing Swift package test job; existing triggers keep working.
- [x] #2 Web-only and Backlog-only classification stays unchanged; all existing Swift commands, job and branch rules remain in force.
- [x] #3 Actionlint and tests of the actual classifier pass, and the prerequisite PR runs all four Swift test steps successfully on its exact head.
<!-- AC:END -->

## Implementation Plan

<!-- SECTION:PLAN:BEGIN -->
1. Add apps/apple/* to the existing Swift package path case in CI; leave the job, triggers, and all other paths unchanged.
2. Run actionlint, exercise the YAML classifier against isolated synthetic Git commits, and check the diff.
3. Record the local evidence and leave AC3 open for all four Swift test steps on the exact PR head.

4. Address review: read NUL-delimited Git paths from a temporary file, preserve Git failures, and test unusual filenames and invalid refs in the actual classifier.
<!-- SECTION:PLAN:END -->

## Implementation Notes

<!-- SECTION:NOTES:BEGIN -->
- Added only apps/apple/* to the existing Swift package path case in .github/workflows/ci.yml. The four Linux Swift test steps, job condition, workflow events, and existing path patterns are unchanged; no branch protection changes.
- actionlint 1.7.12 on .github/workflows/ci.yml and git diff --check both exited 0 with no diagnostics.
- Executed the YAML classify step in Bash against isolated synthetic Git commits: 16/16 cases passed, checking all three outputs. Nested Apple add, delete, rename out (Git R100), and Apple + Backlog enabled Swift; the four Swift package paths, fixtures, content, parity script, and CI workflow still enabled it. Web-only and Backlog-only kept Swift disabled; empty PR and push still ran full checks. Scratch was removed.
- AC3 remains open: the prerequisite PR must run and pass all four Swift test steps on its exact head. No local Swift or Apple suites were run for this workflow-only edit.

- Review fix: use NUL-delimited Git paths through a temporary file removed by an EXIT trap. Write the diff before checking its size or parsing it so Git failures propagate and an empty successful diff still runs full checks. Existing paths, triggers, and job remain unchanged.
- actionlint 1.7.12 and git diff --check both exited 0 with no diagnostics. The actual YAML classifier passed 31/31 isolated Git fixtures, including Apple adds, deletes, and renames out with double quotes, non-ASCII, literal newlines and tabs, plus unusual Backlog-only names. Missing base and head refs each propagated Git exit 128 and wrote zero outputs. Temp cleanup was verified on success and failure; scratch was removed.
- AC3 remains open pending all four real Swift test steps on the exact prerequisite PR head.

PR #1435: exact head 73d53cfcce35a8a797436bcf0bedcb5a10b09cf0 passed the complete CI run 48931330644, including each of the four real Swift package steps, plus Test guard and Copilot review with no findings. Independent local review APPROVE. This task-record-only update must pass fresh exact-head CI and review before merge.
<!-- SECTION:NOTES:END -->

## Final Summary

<!-- SECTION:FINAL_SUMMARY:BEGIN -->
Apple app diffs now run the existing Swift package CI job, including deletions and unusual filenames. No CI tests or branch protection were weakened. Verified 31/31 real classifier cases, actionlint and all four Swift test steps in GitHub CI.
<!-- SECTION:FINAL_SUMMARY:END -->
