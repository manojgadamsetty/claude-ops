---
name: validate
description: Validate static-site links, JSON, JavaScript, HTML structure, and local serving.
---

# Validate

## Goal
Run the smallest complete verification for this dependency-free static site.

## Workflow
1. Run `python3 scripts/validate.py`.
2. Run `node --check app.js && node --check theme.js`.
3. Start `python3 -m http.server 4173 --bind 127.0.0.1`.
4. Request `/`, `/styles.css`, `/app.js`, and at least one template.
5. Stop the verification server.
6. Report exact passing and failing commands; do not shape-fall back or claim success when a check fails.

## Cross-links
- Use `static-site-review` for finding and explaining defects.
- Use `commit` only after validation passes.
- Use `raise-pr` after the commit is pushed to a feature branch.
