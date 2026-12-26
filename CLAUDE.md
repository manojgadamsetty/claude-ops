# claude-ops

## Build and verify
- This repository has no build step. It is plain HTML, CSS, and JavaScript.
- Serve locally: `python3 -m http.server 4173`
- Validate links and JSON: `python3 scripts/validate.py`
- Preferred full validation: `python3 scripts/validate.py && node --check app.js && node --check theme.js`
- Check JavaScript: `node --check app.js && node --check theme.js`
- Deploys to GitHub Pages through `.github/workflows/pages.yml`.

## Layout
- `index.html` - start guide, first exercise, and clickable project workflow
- `modules/` - 15 standalone, responsive lesson pages with LLDs, examples, and exercises
- `styles.css` - tokens, responsive layout, theme, and print CSS
- `app.js` - search, tabs, copy buttons, and mobile navigation
- `theme.js` - applies saved/system theme before CSS to prevent page-load flashes
- `templates/` - copyable starter files for Claude users
- `docs/ARCHITECTURE.md` - implementation and dependency map
- `.claude/` - project instructions, skills, agents, commands, and guardrails
- `.claude/skills/validate/` - static-site validation workflow
- `.claude/skills/commit/` - Conventional Commit workflow
- `.claude/skills/raise-pr/` - branch push and PR workflow
- `.claude/settings.json` - project permissions and lightweight validation hooks
- `.mcp.json` - shared MCP server configuration; secrets are environment variables
- `scripts/validate.py` - dependency-free content and configuration validation

## Clarify before planning
- Before creating or acting on a plan, check for material unknowns in the goal, scope, constraints, acceptance checks, or risk.
- If an unknown would require an assumption that could change the work, ask the user focused questions and wait for answers before presenting the plan or making changes.
- Do not invent user preferences or silently treat a guess as an agreed decision. If nothing material is unclear, briefly confirm the understood outcome and proceed without unnecessary questions.
- Asking first prevents wrong-scope work and avoidable rework, surfaces safety or acceptance requirements early, and leaves important decisions with the user.

## Conventions
- Keep the site dependency-free. Do not add frameworks, CDNs, package managers, or generated assets.
- Preserve the monochrome palette and the two light/dark themes.
- Use semantic HTML, visible keyboard focus, labels, and ARIA state.
- Search text and navigation must work without a network service.
- Keep new code plain, small, and accessible.
- Keep user-specific Claude state in local settings; let Claude Code manage `~/.claude.json`.
- Never commit credentials; reference environment variables in `.mcp.json`.
- Read `docs/ARCHITECTURE.md` before moving code or changing navigation across modules.
- Keep the same course sidebar, lesson sequence, and previous/next links on every module page.
- Every lesson must include a practical example, a counterexample, and an exercise.
- Verify relative links and JavaScript syntax after edits.
