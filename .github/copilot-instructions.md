# Repository instructions

Use Claude Ops as a dependency-free static website.

- Before creating or acting on a plan, check for material unknowns in the goal, scope, constraints, acceptance checks, or risk. If resolving one would require an assumption that changes the work, ask the user focused questions and wait for answers before presenting the plan or editing. If nothing material is unclear, briefly confirm the outcome and proceed; do not ask questions as a ritual. This prevents wrong-scope work and rework, surfaces risk early, and keeps decisions with the user.
- Read `docs/ARCHITECTURE.md` before cross-cutting changes.
- Keep HTML, CSS, and JavaScript framework-free.
- Preserve the system theme preference, localStorage theme, `/` search shortcut, Escape behavior, copy feedback, mobile drawer, and print styles.
- Maintain semantic HTML and keyboard accessibility.
- Keep every internal link and heading anchor valid.
- Use `node --check app.js` after JavaScript edits.
- Use `node --check theme.js` after theme initialization edits.
- Serve locally with `python3 -m http.server 4173` and verify key assets.
- Do not add secrets or external CDNs.
- Update documentation in the same change as structural behavior.
- Use the validation workflow before commits: `python3 scripts/validate.py && node --check app.js && node --check theme.js`.
- Use Conventional Commit subjects and the Copilot co-author trailer.
- Do not raise or merge pull requests from unvalidated or uncommitted work.
