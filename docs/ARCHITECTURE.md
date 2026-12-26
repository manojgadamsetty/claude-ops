# claude-ops Architecture

## Topology

```text
Browser
  |
  +-> index.html
  |     +-> styles.css
  |     +-> app.js
  |     +-> templates/* (linked starter assets)
  |
  +-> GitHub Pages
        |
        +-> .github/workflows/pages.yml
              +-> scripts/validate.py
              +-> node --check app.js
              +-> actions/upload-pages-artifact
              +-> actions/deploy-pages
```

## Entry points
- `index.html` - user-facing document and all manual sections
- `app.js` - browser behavior and DOM enhancement
- `scripts/validate.py` - standard-library-only link, anchor, JSON, and starter-template checks
- `.github/workflows/pages.yml` - deployment entry point

## Modules and ownership
| Area | Owns | Public contract |
|---|---|---|
| Content | `index.html`, section copy, starter links | Heading IDs and section anchors |
| Presentation | `styles.css` | CSS variables and responsive states |
| Interaction | `app.js` | DOM elements and keyboard behavior |
| Templates | `templates/` | Standalone copyable configuration examples |
| Validation | `scripts/validate.py` | Local and CI checks; no third-party Python modules |
| Repository automation | `.github/` | GitHub Pages and Copilot instructions |

## Data flow
1. GitHub Pages serves static files from the repository root.
2. `index.html` loads `styles.css` and `app.js`.
3. `app.js` progressively enhances search, tabs, copy actions, theme, and mobile TOC.
4. Templates remain normal static files and are never imported at runtime.
5. Pages CI runs the Python validator and JavaScript syntax check before publishing.

## Key invariants
- The site works over `file://` and GitHub Pages paths.
- Relative links do not depend on a build output directory.
- No external network dependency is required to render or search the manual.
- Theme choice persists in `localStorage`; system preference is used for the initial value.
- Search filters sections but never alters the DOM text or source.

## Do not touch
- The 13 section IDs unless navigation is updated in the same change.
- The monochrome palette or external-dependency-free constraint without an explicit requirement.
- `.env`, credentials, acceptance tests, or hard-reset/clean Git operations.
- The Pages workflow deployment permissions unless deployment behavior changes.

## Ownership and blast radius
- Primary owner: repository maintainers
- Blast radius: content edits are low risk; navigation/theme/print changes affect all pages
- Structural changes must update this file in the same pull request.
- `.claude/settings.local.json` and `.env` files are local only and must not be committed.
- Keep shared MCP definitions in `.mcp.json`; supply credential values through environment variables.
