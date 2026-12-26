---
name: raise-pr
description: Push a validated branch and raise a review-ready GitHub pull request.
---

# Raise PR

## Goal
Create a GitHub pull request from a validated, focused branch.

## Workflow
1. Run `validate`.
2. Run `commit` only if there are task changes not in the latest commit.
3. Confirm the current branch is not `main` or `master`.
4. Push with `git push -u origin HEAD`.
5. Use `gh pr create --fill` or pass an explicit title/body.
6. Keep the PR title aligned with the Conventional Commit subject.
7. Include:
   - behavior summary
   - implementation details
   - exact validation commands and outcomes
   - deployment or rollback impact
   - linked issue or acceptance criteria when available
8. Report the PR URL and number.

## Guardrails
- Never raise a PR for uncommitted work.
- Never claim validation or deployment succeeded without command evidence.
- Do not bypass branch protection or merge the PR automatically.
