---
name: verification
description: Run SDLC Phase 7 for a Jira ticket - generate and run a verification suite for the code (unit and integration tests, lint, dependency check) and a content quality check of the final output documents, then report real results in docs/{KEY}/verification-agent-output.text. Use when the user says "verify", "run verification", "verify the implementation", "check the output documents", or gives a Jira key after implementation.
argument-hint: <JIRA-KEY> [code | docs | all]
---

# Verification workflow

Argument: `$ARGUMENTS`. The first word is the Jira key; an optional second word narrows the scope: `code`, `docs` or
`all` (default `all`). If the key is missing, ask for it.
The work is done by the `verification-agent`. This skill drives the flow and owns the user interaction.

## What is verified
- **Code:** unit and integration tests (Jest), lint, coverage if a script exists, dependency check (`npm audit`,
  report only), structure against the architecture, flakiness (repeat runs).
- **Final output documents:** content quality of every document in `docs/{KEY}/`: completeness, status consistency,
  traceability FR/NFR/AC to architecture, plan tasks and tests, accuracy of claims, naming and location, clarity,
  safety (no secrets), diagram validity.

## Steps
1. **Validate the key** matches `^[A-Z][A-Z0-9]+-\d+$`.
2. **Gate.** Required: the requirements, architecture, plan and `implementation-agent-output.text`. For scope `code` or
   `all`, `package.json` and `src/` must exist. If something is missing, say what, name the earlier phase, and stop.
   For scope `docs` only, the code is not needed.
3. **State check.** If `docs/{KEY}/verification-agent-output.text` exists, update it; never create a duplicate.
   Results also go to the project-root `test-results/` folder: `verification-summary.json` (the JSON test execution
   summary, overwritten each run, previous kept as `verification-summary.previous.json`) and raw `<suite>-run-<n>.log`
   files. The folder is git-ignored.
4. **Run** the `verification-agent` with the key and scope. It builds the verification matrix, generates only the
   missing deterministic tests, runs the checks and writes the output file.
5. **Present the result** (read it from `test-results/verification-summary.json`, after confirming the JSON parses):
   overall result (`VERIFIED`, `NOT_VERIFIED` or `PARTIAL`), counts (run, passed, failed, not run, gated), ACs by coverage, and findings by severity (High first). Show real command results. Never soften a
   failure and never report a check as passed that did not run.
6. **Failures.** Findings about production code go to the `implementation-agent` for fixing (with the user's approval),
   then re-run this skill. Findings about documents go to the agent that owns the document, with approval.
7. **Approval checkpoint (human in the loop).** Summarize results, findings, gated and not-run items, and the
   affected files. Wait for explicit approval. Only the human sets `APPROVED`.
8. **Do not commit.** Committing needs separate explicit approval.

## Rules
- Do **not** run Playwright or enable its Jenkins stage until the user grants permission; report it as `GATED`.
- The verifier does not modify production code, approved documents or dependencies. It may add test files and its own
  output file.
- No weakening or skipping a test to pass. A skipped check is reported as skipped.
- No secrets in any output; do not open `.mcp.json`.
- Node version on the machine is recorded; a mismatch with Node 22 is reported as a limitation.

## Completion report
Work completed, files created or modified (including generated tests), commands run with real results, findings,
gated and not-run items, limitations, status and handoff. Next phase: pull request, which needs the verification
result and the user's approval.
