---
description: Validate and create a focused Conventional Commit
allowed-tools: Bash(git:*), Bash(node:*), Bash(python3:*), Read, Grep, Glob
model: sonnet
---

Use the `commit` and `validate` skills. Validate the repository before staging.
Create one focused commit; never include unrelated changes or secrets.
Report the commit subject and hash.
