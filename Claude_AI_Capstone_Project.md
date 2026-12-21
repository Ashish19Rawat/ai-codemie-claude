# Claude AI Capstone Project

Agentic SDLC Use Case: Automated Documentation Sync

*Team Exercise | Claude Code Agent Mode*

# Project Overview

In this capstone, build an Agentic SDLC Pipeline implementation from scratch using Claude's capabilities and features. The SDLC implementation should be driven entirely through Claude Code agents, prompts, instructions, skills, hooks, and MCP integrations as needed.

Practice the complete software delivery lifecycle - from writing requirements to merging a production-ready pull request - with Claude as your AI pair programmer at every step.

**Step 1: Requirements**

Use Claude Code or Claude Chat to collaboratively define and document the functional and non-functional requirements for the given user story.

Read a new user story from Jira, Confluence, or a Word document.

Let Claude ask clarifying questions and let the user respond to those questions.

Capture the final requirements in `requirements-output.text` and commit the file.

**Step 2: Architecture**

Use Claude Code or Claude Chat to design the high-level system architecture. Ask Claude to propose component diagrams, technology choices, and data flow.

Ask Claude for an architecture recommendation based on `requirements-output.text`.

Document the proposed architecture in `architecture-output.text`.

Identify the key components and their responsibilities.

**Step 3: Design Review**

Use Claude Code or Claude Chat to conduct a structured design review of the architecture before writing any production code. Treat Claude as a senior reviewer.

Share `architecture.md` with Claude and ask it to identify risks and gaps.

Document review findings and agreed design decisions in `design-review.md`.

Update `architecture.md` if issues are found.

**Step 4: Implementation Planning**

Use Claude Code or Claude Chat to break the approved architecture down into a prioritized, dependency-ordered task list.

Ask Claude to generate a task breakdown from `architecture.md`.

Document the plan in `impl-plan.md`, ordered by dependency.

Identify blocked tasks that cannot start until another task finishes.

**Step 5: Implementation**

Use Claude Code to implement the changes approved by the human-in-the-loop.

Claude Code features to use in this step:

- `CLAUDE.md` for repository instructions and project conventions
- Custom agents or subagents for specialized implementation work
- Agent Skills for repeatable workflows
- MCP integrations for Jira, Confluence, or repository services as needed
- Hooks for deterministic pre/post-operation checks
- Planning and permission prompts for human approval

**Step 6: Review**

Use Claude Code to perform a structured code review of the implementation before creating the pull request. Claude acts as a peer reviewer.

Code review checklist - ask Claude to evaluate each area:

| **Review Area** | **Review Question** |
| --- | --- |
| **Correctness** | Does each component behave as specified in `requirements.md`? |
| **Security** | Are secrets excluded from output? Is user input validated? |
| **Error Handling** | Are all API failures, missing files, and empty repositories handled gracefully? |
| **Test Coverage** | Do tests cover the happy path and the "Not Found" or missing-field edge cases? |
| **Code Clarity** | Are function names self-explanatory? Is logic easy to follow without comments? |
| **DRY Principle** | Is duplicated logic present that Claude can refactor into a shared function? |
| **Dependency Safety** | Does Claude flag known-vulnerable package versions? |

**Step 7: Verify**

Use Claude Code to generate and run a comprehensive verification suite. Verify both the code (unit and integration tests) and the final output document (content quality check).

**Step 8: Pull Request Using Agentic SDLC**

Use Claude Code Agent Mode to create the pull request, including the pull request description, changelog entry, and review checklist, completing the full Agentic SDLC cycle.

Required pull request description sections (Claude must generate all of these):

**Summary** - 2-3 sentence overview of what was built and why.

**Changes Made** - Bulleted list of all files added or modified and the reason.

**Test Evidence** - Paste the test run output or link to CI results.

**Known Limitations** - Anything marked "Not Found" or out of scope.

**Reviewer Checklist** - A checklist the reviewer must complete before approval.
