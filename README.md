# Claude Ops

Claude Ops is a zero-build-step, beginner-friendly learning guide and starter kit for engineers using Claude and Claude Code. It explains core ideas with clear examples, gives small practice steps, and leaves advanced automation for later. The website is plain HTML, CSS, and JavaScript. Python is used only for repository validation and small automation scripts; no package installation is needed.

## Learning path

New to Claude Code? Read lessons 1–3 to get oriented and understand how Claude works in a repository. Then try the prompt exercise in lesson 10 and verify the result using lesson 11. Lessons 7–9 and 13–15 are reference topics; you can return to them when you need those tools.

## Repository guide

| Path | Purpose |
|---|---|
| `index.html` | Course home, learning path, and links to each lesson |
| `modules/` | 15 separate HTML lesson pages, each with a concept diagram, examples, and practice |
| `styles.css` | Responsive layout, light/dark themes, and print styles |
| `app.js` | Search, shared lesson navigation, tabs, copy controls, and mobile drawer |
| `theme.js` | Applies the saved/system theme before the page styles render |
| `templates/` | Copyable Claude, MCP, settings, skill, agent, and command examples |
| `docs/ARCHITECTURE.md` | System map, page flow, and repository invariants |
| `scripts/validate.py` | Dependency-free multi-page links, anchors, practice, JSON, and template checks |
| `.claude/` | Claude Code project settings, rules, skills, agents, and commands |
| `.github/` | Copilot instructions, prompts, agents, skills, and Pages workflow |

## Local setup and validation

Requirements: Python 3 and Node.js. The site itself has no install or build step.

```sh
python3 --version
node --version
python3 -m http.server 4173
```

Open `http://localhost:4173` to view the site. Stop the server with `Ctrl+C`.

Run the repository checks before committing:

```sh
python3 scripts/validate.py
node --check app.js
node --check theme.js
```

The Python validator uses only the Python standard library: no `pip install`, virtual environment, or `requirements.txt` is needed. It checks links and anchors across the home page and all 15 modules, verifies the home-page project flow links to every module, checks every module has an LLD, diagram, good/bad examples, and practice task, parses JSON configuration examples, and checks starter templates exist. JavaScript syntax is checked separately by Node.

### Adding Python automation

Put small repository automation scripts in `scripts/`. Prefer the standard library for simple file, link, and JSON checks so contributors and CI do not need dependency setup. A good automation script should:

1. have a focused name and one clear job;
2. resolve repository paths relative to `__file__`, not the caller's working directory;
3. print actionable errors and exit non-zero on failure;
4. avoid reading secrets or changing files unless explicitly designed to do so;
5. document its invocation here and run it from the Pages workflow when it protects deployment.

For scripts that genuinely need third-party packages, add a pinned `requirements.txt`, create a virtual environment (`python3 -m venv .venv`), activate it, and install the declared requirements. Do not add dependencies just for the current validator.

## Claude Code configuration and environment variables

Keep configuration in the supported file for its scope. Do not treat `~/.claude.json` as a project settings file: Claude Code maintains that file for user state and locally scoped MCP configuration. Prefer the CLI to manage it.

| File / location | Scope | Put here |
|---|---|---|
| `CLAUDE.md` | Project, committed | Short repository instructions and links to deeper docs |
| `.claude/settings.json` | Project, committed | Shared permissions, hooks, and team defaults; contains no secrets |
| `.claude/settings.local.json` | This checkout, untracked | Personal project overrides; never commit |
| `~/.claude/settings.json` | User, local to your account | Personal Claude Code preferences |
| `.mcp.json` | Project, committed | Team MCP server definitions; use `${ENV_VAR}` for secret values |
| `~/.claude.json` | User-managed by Claude Code | User/local MCP state; use `claude mcp` commands rather than hand editing |

### Configure a project MCP environment variable

1. Add a server definition to `.mcp.json`. Keep credentials as environment variable references, never literal tokens:

   ```json
   {
     "mcpServers": {
       "internal-api": {
         "type": "stdio",
         "command": "npx",
         "args": ["-y", "@example/internal-mcp-server"],
         "env": {
           "API_KEY": "${INTERNAL_API_KEY}"
         }
       }
     }
   }
   ```

2. Set `INTERNAL_API_KEY` in your local shell environment or approved secret manager, then start Claude Code from that environment. For a short-lived local test, the shell form is `export INTERNAL_API_KEY="<your-value>"` on macOS/Linux/WSL or `$env:INTERNAL_API_KEY = "<your-value>"` in PowerShell. Avoid putting real credentials in shell history; use your organization's secret manager or OS credential tooling for persistent use.
3. Run `claude mcp list` and `/mcp` to verify/authenticate the server.
4. If a variable is missing, inspect the MCP startup error and confirm the variable is available to the Claude Code process. Do not add the value to `.mcp.json`, `CLAUDE.md`, logs, or a committed `.env` file.

For a one-user server, use `claude mcp add --scope user ...`; for an unshared project override, use local scope through the CLI. Put a server in committed `.mcp.json` only when teammates should share the definition and can provide their own environment value.

`templates/.mcp.json` shows a more complete example. `templates/settings.json` is an example of permissions and hooks; inspect and adapt commands to the actual project before copying it.

## Claude and Copilot workflows

- Claude Code instructions and path-specific rules: `CLAUDE.md`, `.claude/rules/`
- Reusable Claude procedures: `.claude/skills/`
- Claude subagents and slash commands: `.claude/agents/`, `.claude/commands/`
- Claude project hooks and permissions: `.claude/settings.json`
- Copilot repository instructions: `.github/copilot-instructions.md`
- Copilot scoped instructions: `.github/instructions/`
- Copilot agents, skills, and prompts: `.github/agents/`, `.github/skills/`, `.github/prompts/`

The Claude and Copilot repository instructions ask the user to resolve material ambiguities before a plan or edit begins. This avoids guessed scope, missed requirements, risky decisions, and rework; when the request is already clear, the assistant should confirm its understanding and proceed without unnecessary questions. See Lesson 09 for examples.

Run validation before creating a commit. Use a Conventional Commit subject, for example `feat: add local MCP setup guidance`, and include the repository's Copilot co-author trailer. Push a feature branch and open a review-ready PR only after validation and commit are complete. See `.claude/skills/validate/`, `.claude/skills/commit/`, and `.claude/skills/raise-pr/` for the detailed workflows.

## Enable GitHub Pages

1. Push this repository to GitHub on the default `main` branch.
2. Open **Settings → Pages**, set **Source** to **GitHub Actions**, and save.
3. Push a commit to `main` or run **Actions → Deploy Claude Ops Pages → Run workflow**. The workflow validates the site before deploying it to `https://<owner>.github.io/claude-ops/`.
