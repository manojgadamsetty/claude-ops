# claude-ops Architecture

## Topology

```text
Browser
  |
  +-> index.html
  |     +-> styles.css
  |     +-> app.js
  |     +-> modules/*.html
  |           +-> shared styles.css and app.js
  +-> templates/* (linked starter assets)
  |
  +-> GitHub Pages
        |
        +-> .github/workflows/pages.yml
              +-> scripts/validate.py
              +-> node --check app.js
              +-> node --check theme.js
              +-> actions/upload-pages-artifact
              +-> actions/deploy-pages
```

## Entry points
- `index.html` - start guide, first exercise, and clickable project workflow
- `modules/*.html` - fifteen independently addressable lesson pages
- `app.js` - browser behavior and DOM enhancement
- `scripts/validate.py` - standard-library-only checks for page links, anchors, examples, JSON, and starter files
- `.github/workflows/pages.yml` - deployment entry point

## Modules and ownership
| Area | Owns | Public contract |
|---|---|---|
| Course content | `index.html`, `modules/*.html` | Page filenames, lesson order, diagrams, practice examples |
| Presentation | `styles.css` | CSS variables, responsive states, diagrams, and page transitions |
| Theme startup | `theme.js` | Apply saved/system theme before CSS paints |
| Interaction | `app.js` | Navigation, search, copy, tabs, theme toggle, and mobile behavior |
| Templates | `templates/` | Standalone copyable configuration examples |
| Validation | `scripts/validate.py` | Local and CI checks; no third-party Python modules |
| Repository automation | `.github/` | GitHub Pages and Copilot instructions |

## Data flow
1. GitHub Pages serves static files from the repository root.
2. The home page and each lesson load `theme.js` before `styles.css` to avoid a theme flash.
3. `app.js` builds the shared sidebar from lesson filenames and progressively enhances search, tabs, copy actions, theme, and the mobile drawer.
4. Each lesson is a normal HTML file; navigation works with relative paths and no build output.
5. Pages CI runs the Python validator and JavaScript syntax check before publishing.

## Key invariants
- The site works over `file://` and GitHub Pages paths.
- Relative links do not depend on a build output directory.
- No external network dependency is required to render or search the manual.
- Theme choice persists in `localStorage`; system preference is used for the initial value.
- Search filters local lesson topics or the five home-page workflow steps; it never alters source content.
- Every lesson includes a low-level flow that traces its topic through concrete actions or decisions.
- Every module page has one practical example, one bad-practice example, and an exercise.

## Do not touch
- Module filenames unless the home cards, dynamic sidebar, lesson count, and previous/next links are updated together.
- The monochrome palette or external-dependency-free constraint without an explicit requirement.
- `.env`, credentials, acceptance tests, or hard-reset/clean Git operations.
- The Pages workflow deployment permissions unless deployment behavior changes.

## Ownership and blast radius
- Primary owner: repository maintainers
- Blast radius: content edits are low risk; navigation/theme/print changes affect all pages
- Structural changes must update this file in the same pull request.
- `.claude/settings.local.json` and `.env` files are local only and must not be committed.
- Keep shared MCP definitions in `.mcp.json`; supply credential values through environment variables.
