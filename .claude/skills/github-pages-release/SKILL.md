---
name: github-pages-release
description: Prepare and verify a GitHub Pages release.
---

# GitHub Pages Release

## Goal
Ensure the repository can publish the static site through GitHub Actions.

## Workflow
1. Confirm no build artifact or framework is required.
2. Validate every relative link and all Pages workflow paths.
3. Validate `index.html`, `styles.css`, and `app.js`.
4. Confirm JSON templates parse.
5. Test the site on a local HTTP server.
6. Summarize the commit and deployment steps.

## Guardrails
- Never place secrets in template or workflow files.
- Do not change Pages permissions unless the workflow explicitly requires it.
- Do not claim deployment succeeded until GitHub Actions reports success.
