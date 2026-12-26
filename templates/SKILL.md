---
name: safe-pr-review
description: Review a pull request for correctness, security, and test coverage.
---

# Safe Pull Request Review

## Goal
Produce a concise, evidence-backed review of a proposed code change.

## Workflow
1. Inspect the diff and identify changed boundaries.
2. Read the directly affected source, tests, and public contracts.
3. Check authorization, validation, data integrity, concurrency, and failure behavior.
4. Rank findings by severity; do not report style-only issues as defects.
5. Run the smallest relevant tests, then report commands and outcomes.

## Output
- **Findings:** file and line, impact, and a minimal fix.
- **Verification:** exact commands run and their result.
- **Open questions:** assumptions that require maintainer confirmation.

## Guardrails
- Do not edit files.
- Do not claim a test passed unless it was run.
- Do not invent versions or APIs; inspect local sources first.
