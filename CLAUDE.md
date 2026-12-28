# Project Instructions - Agentic SDLC Capstone

Capstone use case: an Agentic SDLC pipeline driven by Claude Code (agents, skills, hooks, MCP). Full brief:
`Claude_AI_Capstone_Project.md`. Current ticket in progress: **EPMCDMETST-75773** "Migrate API from Spring to node"
(scaffold only: build the Node.js framework/skeleton, no endpoints migrated yet).

## Working principles
- Inspect the repository and read the relevant upstream documents before proposing changes.
- Do not assume functionality that is not documented. Ask when requirements are ambiguous, incomplete or contradictory.
- Separate confirmed facts, assumptions, recommendations and open questions. Mark gaps `Not Found` or
  `Needs Clarification`; never fill them in.
- Prefer simple, maintainable solutions. Preserve existing functionality unless a change is approved.
- Never claim a task, test, commit or PR is complete unless it was actually done and verified.
- Update existing files instead of creating duplicates.

## SDLC phases, agents and output files
Each phase reads the previous phase's output. If an upstream document is missing or not `APPROVED`, stop and ask.

| Phase | Agent / skill | Output |
|---|---|---|
| 1 Requirements | `requirement-analysis-agent`, skill `requirements-analysis` | `docs/{KEY}/requirement-analysis-agent-output.text` |
| 2 Architecture | `architect-agent` | `docs/{KEY}/architecture-output.text` |
| 3 Design review | `design-review-agent`, skill `design-review` | `docs/{KEY}/design-review-agent-output.text` |
| 4 Implementation plan | `implementation-planning-agent` | `docs/{KEY}/impl-plan-output.text` |
| 5 Implementation | `implementation-agent` | code in `src/`, `tests/`, `playwright/`; progress in `docs/{KEY}/implementation-agent-output.text` |
| 6 Review | (not built yet) | per the capstone brief |
| 7 Verification | `verification-agent`, skill `verification` | `docs/{KEY}/verification-agent-output.text` (plus generated tests in `tests/`) |
| 8 Pull request | `pull-request-agent` | `docs/{KEY}/pull-request-agent-output.text` (PR description, changelog entry, reviewer checklist); branch `feature/{KEY}` |

**Output naming:** ticket documents are plain-text files named `{agentName}-output.text` (extension `.text`, not `.md`),
stored under `docs/{KEY}/` using the full Jira key (for example `docs/EPMCDMETST-75773/`). Never in the repo root.
(The brief names `requirements-output.text` and `architecture-output.text`; the agent-name rule above is the
current instruction. The architecture file name is still to be aligned with it.)

## Technology constraints (from the approved requirements)
- Node.js 22; application code in JavaScript, in `src/`; Express.js.
- Unit tests: Jest. API automation: Playwright with TypeScript, in `playwright/`.
- Structured logging (pino recommended); environment-based configuration through environment variables.
- CI: Jenkins. A Jenkinsfile with general commands; no deploy stage.
- Spring API sample responses are kept as JSON in the project (reference for the response shape). Never invent
  Spring contracts.
- Design choices beyond these (Ajv, ES modules, Express 4.x, `/api/v1`, one root `package.json`, bare Express) live in
  the architecture document and are not final until it is `APPROVED`.
- **Do not run Playwright** (or enable its Jenkins stage) until the user gives explicit permission.

## Human-in-the-loop
Explicit approval is required before: finalizing requirements, approving architecture/design, approving the plan,
significant implementation changes, running Playwright, committing or pushing, and creating, updating or merging a PR.
For each approval request: summarize the change, state assumptions and risks, list affected files, then wait.
Only the human sets `APPROVED`. An agent never sets it on its own.

## Working with agents
- Subagents cannot always ask the user. If `AskUserQuestion` is not available, return the numbered questions (each
  with a proposed default and 2-3 options) to the caller, who asks the user. Record answers verbatim as the source.
- Jira MCP tools (`mcp-atlassian`) are deferred: load their schemas with ToolSearch before calling them.
- Confluence is read only if a Confluence tool exists; otherwise ask the user to paste the page. Word `.docx`
  stories are read by extracting `word/document.xml`.
- Agents design and document; they do not write production code outside the implementation phase.

## Git
- This folder is currently not a git repository. Do not run `git init`; ask first.
- Commit only after explicit user approval, stage specific files (never `git add -A` or `.`), never push, never skip
  hooks, never amend. End commit messages with `Co-Authored-By: Claude Code <noreply@anthropic.com>`.

## Security and quality
- Never expose or hardcode secrets, tokens or credentials. Jira API tokens belong in environment variables, never in
  files. `.mcp.json` was previously found to contain a hardcoded token: report it without reproducing the value, and
  rotate it.
- Validate external input. Handle missing files, unavailable sources, empty repositories and API failures
  gracefully. Do not suppress errors to make a workflow look successful.
- Deterministic tests; no fixed sleeps. Report real test results, including failures and anything not run.
- Do not state library versions as fact unless they were verified; write `Not verified`.

## Status vocabulary
`PROPOSED`, `NEEDS_CLARIFICATION`, `UNDER_REVIEW`, `APPROVED`, `IN_PROGRESS`, `BLOCKED`, `COMPLETED`, `VERIFIED`.

## Phase completion report
Work completed, files created or modified, decisions made, validations run, open questions or limitations,
approval/handoff status.
