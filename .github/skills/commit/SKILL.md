---
name: commit
description: Validate and create a focused Conventional Commit.
---

# Commit

1. Run `python3 scripts/validate.py && node --check app.js && node --check theme.js`.
2. Inspect staged and unstaged changes.
3. Stage only task-related files.
4. Run `git diff --cached --check`.
5. Use an imperative Conventional Commit subject, 72 characters or fewer.
6. Include `Co-authored-by: Copilot <223556219+Copilot@users.noreply.github.com>`.
7. Never amend, force push, reset hard, or commit secrets.
