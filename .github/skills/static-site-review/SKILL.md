---
name: static-site-review
description: Review static-site correctness, accessibility, and Pages deployment.
---

# Static Site Review

1. Read repository instructions and `docs/ARCHITECTURE.md`.
2. Inspect affected HTML, CSS, JavaScript, templates, or workflow files.
3. Verify links, lesson navigation, keyboard behavior, themes, and responsive states.
4. Run `node --check app.js && node --check theme.js`.
5. Serve locally and request key assets.
6. Report findings before optional implementation recommendations.

Do not add dependencies or external CDNs.
