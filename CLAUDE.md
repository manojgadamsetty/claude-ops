# claude-ops

## Build and verify
- This repository has no build step. It is plain HTML, CSS, and JavaScript.
- Serve locally: `python3 -m http.server 4173`
- Validate links and JSON: `python3 scripts/validate.py`
- Preferred full validation: `python3 scripts/validate.py && node --check app.js`
- Check JavaScript: `node --check app.js`
- Deploys to GitHub Pages through `.github/workflows/pages.yml`.

## Layout
- `index.html` - semantic content and all 13 manual sections
- `styles.css` - tokens, responsive layout, theme, and print CSS
- `app.js` - theme, search, tabs, copy buttons, and mobile navigation
- `templates/` - copyable starter files for Claude users
- `docs/ARCHITECTURE.md` - implementation and dependency map
- `.claude/` - project instructions, skills, agents, commands, and guardrails
- `.claude/skills/validate/` - static-site validation workflow
- `.claude/skills/commit/` - Conventional Commit workflow
- `.claude/skills/raise-pr/` - branch push and PR workflow
- `.claude/settings.json` - project permissions and lightweight validation hooks
- `.mcp.json` - shared MCP server configuration; secrets are environment variables
- `scripts/validate.py` - dependency-free content and configuration validation

## Conventions
- Keep the site dependency-free. Do not add frameworks, CDNs, package managers, or generated assets.
- Preserve the monochrome palette and the two light/dark themes.
- Use semantic HTML, visible keyboard focus, labels, and ARIA state.
- Search text and navigation must work without a network service.
- Keep new code plain, small, and accessible.
- Keep user-specific Claude state in local settings; let Claude Code manage `~/.claude.json`.
- Never commit credentials; reference environment variables in `.mcp.json`.
- Read `docs/ARCHITECTURE.md` before moving code or changing more than one content surface.
- Verify relative links and JavaScript syntax after edits.
