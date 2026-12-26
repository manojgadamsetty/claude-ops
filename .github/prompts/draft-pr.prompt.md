---
mode: agent
description: Draft a review-ready pull request
---

Inspect the repository diff against `${input:baseBranch|main}`.
Summarize behavior changes, implementation details, verification, deployment risk,
rollback, breaking changes, and open questions.
Do not edit files or claim tests that have not run.
