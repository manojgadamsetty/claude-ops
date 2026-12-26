# Engineering Context

## Build and test
- Install: `npm ci`
- Development: `npm run dev`
- Unit tests: `npm test`
- Full validation: `npm run lint && npm test && npm run build`

## Repository layout
- `src/` — application source
- `test/` or `tests/` — automated tests
- `docs/` — architecture and operating decisions
- `scripts/` — repeatable developer and release automation

## Working conventions
- Keep changes narrow and preserve public interfaces unless the task explicitly changes them.
- Follow existing formatting, naming, error handling, and test patterns.
- Add or update tests for behavior changes.
- Run the smallest relevant test first, then the full validation command.
- Do not edit generated directories, dependency lock content, secrets, or acceptance tests.
- Read the existing source and lockfiles before choosing an API or dependency.
- Before planning or editing, ask the user to resolve any material ambiguity; wait for answers instead of guessing. If the request is clear, briefly confirm the goal and proceed.

## Architecture
- Read `docs/ARCHITECTURE.md` before multi-file or cross-layer changes.
- Stop and report if a proposed change crosses a documented module boundary.
- Update architecture documentation in the same PR as structural changes.
