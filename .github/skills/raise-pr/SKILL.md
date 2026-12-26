---
name: raise-pr
description: Push a validated branch and create a review-ready pull request.
---

# Raise PR

1. Validate and commit the task branch.
2. Confirm the branch is not `main` or `master`.
3. Push with `git push -u origin HEAD`.
4. Create the PR with `gh pr create --fill` or an explicit review-ready body.
5. Include summary, changes, exact validation, risk, rollback, and open questions.
6. Report the PR URL. Never merge or bypass branch protection.
