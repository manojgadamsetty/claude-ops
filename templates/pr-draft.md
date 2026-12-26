---
description: Draft a review-ready pull request
argument-hint: "[base branch]"
allowed-tools: Bash(git:*)
model: sonnet
---

Review the diff against `$ARGUMENTS` or `main` if no argument is supplied.

Draft a pull request with:
- A two-sentence behavior summary
- A bullet list of implementation changes
- Test evidence with exact commands
- Risk and rollout/rollback notes
- Explicit breaking changes or data migration concerns

Do not edit files or claim tests that have not been run.
