---
name: requirements-analysis
description: Analyze a user story from Jira, Confluence or a Word document - find missing and ambiguous requirements, ask clarifying questions, separate functional from non-functional requirements, define acceptance criteria, and write docs/{KEY}/requirement-analysis-agent-output.text for approval. Use when the user says "analyze ticket", "start requirements", "requirement analysis", or gives a Jira key, Confluence page or .docx story.
argument-hint: <Jira key | Confluence URL or ID | path to .docx>
---

# Requirements Analysis workflow

Argument: `$ARGUMENTS`. If empty, ask for the story source.
The work is done by the `requirement-analysis-agent`. This skill drives the flow and owns the user interaction.

## Responsibilities
- Read Jira, Confluence or Word user stories.
- Identify missing and ambiguous requirements.
- Ask clarifying questions and let the user answer.
- Separate functional from non-functional requirements.
- Define acceptance criteria (Given/When/Then).
- Write `docs/{KEY}/requirement-analysis-agent-output.text` (plain text, not `.md`, never in the repo root).

## Steps
1. **Identify the source.**
   - Jira key matching `^[A-Z][A-Z0-9]+-\d+$`: use it as `{KEY}`.
   - Confluence URL/ID or a `.docx` path: ask the user for a name to use as `{KEY}` (the folder name under `docs/`).
   - Free text with no key: ask for the key or a name.
2. **Check state.** If `docs/{KEY}/requirement-analysis-agent-output.text` exists, read it and update it; never create a duplicate.
   Never overwrite an `APPROVED` document without explicit user approval.
3. **Pass 1 (draft).** Delegate to `requirement-analysis-agent` with the key and source. It reads the story
   (Jira MCP tools are deferred: load them with ToolSearch; Confluence only if a tool exists, otherwise ask the user
   to paste the page; `.docx` by extracting `word/document.xml`) and writes the draft with
   `Status: NEEDS_CLARIFICATION`. If the source cannot be read, report the exact error and ask for the text. Never
   invent story content.
4. **Gap analysis.** Check the draft against the checklist below. Every gap or doubt becomes a numbered question with
   why it matters, a proposed default (an assumption, not a decision) and 2-3 concrete answer options.
5. **Ask the user.** Use AskUserQuestion, up to 4 questions per call, proposed default first. Record each answer
   verbatim as the source of the requirement it affects. Never answer for the user.
6. **Pass 2 (finalize).** Send the answers to the agent: fold them in, move resolved items out of the open
   questions, keep unresolved ones as `Needs Clarification`, set `Status: UNDER_REVIEW`.
7. **Approval checkpoint (human in the loop).** Summarize the requirements, assumptions, risks and the affected
   file. Wait for explicit approval. Only after the user says so, set `Status: APPROVED`.
8. **Commit only after approval and only that file.** Check `git rev-parse --is-inside-work-tree`. If this is not a
   git repository, say so and stop; do not run `git init`. If it is, stage only
   `docs/{KEY}/requirement-analysis-agent-output.text`, commit, never push.

## Gap-analysis checklist (what to look for)
- **Missing:** goal and users, scope and out-of-scope, inputs and outputs, data sources, error behaviour, environments,
  priority, dependencies, technology constraints, test and CI expectations, security, performance and volume.
- **Ambiguous:** vague words ("scalable", "maintainable", "considered", "intact", "fast"), terms with two meanings,
  acceptance criteria that cannot be tested, a goal that conflicts with the scope, conflicting statements.
- **Hidden assumptions:** things the story takes for granted that are not written down.
- **Not Found:** anything the source does not state. Mark it `Not Found` or `Needs Clarification`; never fill it in.

## Separating requirements
- **Functional (`FR-n`):** what the system does. Each has a source (ticket field or user answer) and is testable.
- **Non-functional (`NFR-n`):** quality attributes (performance, security, reliability, maintainability, logging,
  delivery). If a candidate comes from project rules and not from the story, label it a candidate until confirmed.
- **Assumptions:** keep in their own table with status `Unconfirmed` or `Confirmed`. Never promote an assumption to
  a requirement silently.

## Acceptance criteria
Given/When/Then, each traceable to the requirement IDs it covers (`AC-n` covers `FR-n`/`NFR-n`). If a criterion is
not testable as written, mark it `Needs Clarification` and ask.

## Template
Use `requirements-template.text` in this folder for the output structure.

## Completion report
Work completed, file created or modified, decisions, validations run, open questions, limitations, status
(`NEEDS_CLARIFICATION`, `UNDER_REVIEW` or `APPROVED`) and whether a commit happened. Next phase: architecture, which
needs the requirements file to be `APPROVED`.
