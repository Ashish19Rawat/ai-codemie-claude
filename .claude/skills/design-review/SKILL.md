---
name: design-review
description: Run SDLC Phase 3 for a Jira ticket - review the architecture against the requirements as a senior reviewer, evaluate seven areas (requirement coverage, component design, integration, error handling, security, testability, maintainability), record findings and agreed design decisions in docs/{KEY}/design-review-agent-output.text, and update the architecture for agreed changes. Use when the user says "design review", "review the architecture", "find risks and gaps", or gives a Jira key after the architecture exists.
argument-hint: <JIRA-KEY>
---

# Design Review workflow

Argument: `$ARGUMENTS` (a Jira key such as `EPMCDMETST-75773`). If empty, ask for it.
The review is done by the `design-review-agent`. This skill drives the flow and owns the user interaction.

## Evaluation areas (mandatory constraints: evaluate all seven)
| # | Area | Question |
|---|---|---|
| E1 | Requirement Coverage | Does the architecture address all requirements? |
| E2 | Component Design | Are all necessary components and responsibilities defined? |
| E3 | Integration | Are component interactions and data flows technically feasible? |
| E4 | Error Handling | Are failure scenarios handled appropriately? |
| E5 | Security | Are authentication, authorization and sensitive data addressed? |
| E6 | Testability | Can components and workflows be tested effectively? |
| E7 | Maintainability | Is the design understandable and free from unnecessary complexity? |

Each area gets a verdict (`PASS`, `PARTIAL`, `FAIL`) with evidence. One cross-cutting check, **C**, looks for technical
contradictions and implementation gaps.

"Addressed" for E5 means the architecture designs the control or states it is out of scope **because the requirements
say so**. Never demand authentication, authorization or hardening that the requirements exclude.

## Steps
1. **Validate the key** matches `^[A-Z][A-Z0-9]+-\d+$`.
2. **Upstream gate.** Both files must exist:
   - `docs/{KEY}/requirement-analysis-agent-output.text`
   - `docs/{KEY}/architecture-output.text`
   If either is missing, stop and tell the user which earlier phase to run (`requirements-analysis`, then the
   `architect-agent`). If the requirements are not `APPROVED`, ask the user whether to review anyway.
3. **State check.** If `docs/{KEY}/design-review-agent-output.text` exists, update it; never create a duplicate.
4. **Pass 1.** Delegate to `design-review-agent` with the key. It evaluates E1-E7 and the C check with evidence, builds the
   requirement-coverage table and writes the findings (each tagged with its area). It does not change the architecture in this pass.
5. **Present findings.** Show the E1-E7 verdicts and the C result as a short table, then the findings by severity (High first). Do not
   soften them.
6. **Ask the user for decisions.** Use AskUserQuestion, up to 4 per call, proposed default first. For each finding
   the user can accept the recommendation, accept the risk, defer it, or give another decision. Record answers
   verbatim.
7. **Pass 2.** Send the decisions to the agent. It records them verbatim, updates `architecture-output.text` only for
   agreed changes (listing each change), and marks findings `RESOLVED`, `ACCEPTED_RISK` or `DEFERRED`.
8. **Approval checkpoint (human in the loop).** Summarize the verdicts, decisions, changes made to the architecture,
   remaining risks and the affected files. Wait for explicit approval. Only the human sets `APPROVED`.
9. **Do not commit.** Committing needs separate explicit approval, and only if a git repository exists.

## What the review must NOT do
- Challenge the user's business requirements.
- Replace mandated technologies with the reviewer's preferences.
- Reject a requirement because the reviewer disagrees with it.
- Introduce unnecessary improvements.
A concern about a mandated choice is reported as an informational `Constraint risk`; the choice stays. A finding must
cite a concrete defect (unmet requirement, missing component, infeasible interaction, unaddressed failure or security
case, contradiction or blocking gap). If the agent's output breaks these rules, reject it and re-run Pass 1.

## Rules
- The review never edits the requirements file. A problem found there is reported to the user.
- The architecture is changed only for decisions the user agreed to, and never if its decision is `APPROVED` without
  explicit approval.
- Do not write application code in this phase.

## Completion report
Work completed, files created or modified, the E1-E7 verdicts and the C result, findings by severity, decisions made, changes to the
architecture, validations run, open questions, limitations, status/handoff.
Next phase: implementation planning, which needs the architecture to be `APPROVED`.
