---
name: commit
description: Create a focused, Conventional Commit after repository validation.
---

# Commit

## Goal
Create one coherent commit with a precise subject and the required Copilot trailer.

## Workflow
1. Run `validate` first. Stop on any failing validation.
2. Inspect `git status --short`, `git diff --cached --stat`, and `git diff --stat`.
3. Review unrelated unstaged changes. Never stage or revert changes that are outside the task.
4. Stage only task-related files with explicit paths.
5. Run `git diff --cached --check`.
6. Choose a Conventional Commit subject:
   - `feat:` new behavior or feature
   - `fix:` defect or regression
   - `docs:` documentation-only change
   - `chore:` maintenance or repository configuration
   - `refactor:` behavior-preserving code rearrangement
   - `style:` formatting-only change
   - `test:` test-only change
7. Use imperative, lowercase, 72-character-or-fewer subjects. Example: `feat: add static-site validation workflow`.
8. Commit with:
   `git -c user.name='Copilot' -c user.email='223556219+Copilot@users.noreply.github.com' commit -m "<subject>" -m "Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>"`
9. Report the commit hash, subject, and files included.

## Guardrails
- Never use `git reset --hard`, force push, or amend an existing commit.
- Never commit `.env`, tokens, private keys, or acceptance-test lock changes.
- Do not commit without validation evidence.
