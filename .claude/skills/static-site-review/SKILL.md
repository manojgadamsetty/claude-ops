---
name: static-site-review
description: Review changes to the dependency-free Claude Ops static site.
---

# Static Site Review

## Goal
Find correctness, accessibility, responsiveness, and deployment regressions in this repository.

## Workflow
1. Read `CLAUDE.md` and `docs/ARCHITECTURE.md`.
2. Inspect the affected HTML, CSS, JavaScript, workflow, or template.
3. Verify relative links and heading/TOC anchors.
4. Check keyboard interaction, mobile drawer behavior, dark mode, and print CSS.
5. Run `node --check app.js && node --check theme.js`.
6. Run a local HTTP server and request the page plus key assets.

## Findings
Report only actionable issues. Cite the file and line. Rank data loss, broken navigation, deployment failure, and accessibility before cosmetic issues.

## Guardrails
- Do not add dependencies or external CDNs.
- Do not claim validation passed unless the command ran.
- Do not edit acceptance tests or secrets.
