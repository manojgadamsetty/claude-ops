---
description: Draft a review-ready pull request
argument-hint: "[base branch]"
allowed-tools: Bash(git:*)
model: sonnet
---

Review the diff against `$ARGUMENTS` or `main`.

Draft:
- behavior summary
- implementation changes
- exact verification commands and outcomes
- deployment impact
- rollout and rollback notes
- breaking changes

Do not edit files or claim tests that have not run.
