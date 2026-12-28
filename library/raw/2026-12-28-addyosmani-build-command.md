---
title: agent-skills /build command (with auto) and incremental-implementation
type: raw
summary: "How /build and /build auto execute a plan, the single approval gate of auto mode, stop conditions, commits and resume."
tags: [addyosmani-agent-skills, agent-execution, long-running-agents]
source: https://github.com/addyosmani/agent-skills/blob/702dac3bb2282d8c88c003acb15070e21331cd08/.claude/commands/build.md
accessed: 2026-12-28
published: unknown
---

# agent-skills /build command (with auto) and incremental-implementation

Source: <https://github.com/addyosmani/agent-skills/blob/702dac3bb2282d8c88c003acb15070e21331cd08/.claude/commands/build.md>, accessed 2026-12-28. Also read `commands/build.toml` (same content), `skills/incremental-implementation/SKILL.md` and the `build.md` commit history. Published: unknown. Version or date it applies to: commit `702dac3b`, release 0.6.21.

## Summary

`/build` does one task and stops. `/build auto` requires a spec, generates a plan if missing, takes one explicit approval, then runs every task in the same session with a commit per task, stopping to ask on failure, ambiguity or risk.

## Key evidence

### Who executes and how

- Default: implement the next pending task with RED, GREEN, full test suite, build, commit, mark complete, stop. ^e1
- Auto: "removes the manual stepping between tasks — **not** the verification"; not faster per task. No subagent per task is described. ^e2
- Auto requires a spec at a known path (`SPEC.md`, `SPEC-<change>.md`, `docs/SPEC.md`, `spec/`); otherwise stop; "do not invent requirements". ^e3
- Clean baseline: stop if uncommitted changes exist outside planning artifacts. ^e4
- Stage only the task's files plus its status update; one commit per task "so any point is a clean rollback". ^e5

### Plan and review

- An existing `tasks/plan.md` is reused only if its `Source spec:` matches the selected spec; else ask to archive or replace. ^e6
- "Single checkpoint": the full plan needs an unambiguous yes; hedged replies do not count. "This is the only human gate". A generated plan is committed before the first task. ^e7
- This differs from the planning skill's checkpoint item "Review with human before proceeding" every few tasks; the command does not say which wins. ^e8
- No agent review of the plan or of the final diff is part of `/build` (silent); it ends with a summary of tasks, tests, commits and anything skipped or left for the user. ^e9

### Blocked, wrong plan, resume

- Stop and ask when: a test or build cannot be fixed without an obvious route (use debugging-and-error-recovery); the spec is ambiguous or a task needs an uncovered decision; a task is high-risk or irreversible, including "anything you can't undo with `git revert`" (use doubt-driven-development, get sign-off). ^e10
- After the user resolves a blocker they re-invoke `/build auto`, which resumes from the next pending task. ^e11
- Behaviour with nobody there beyond stopping: silent. Skipping a blocked task to continue others: not described. ^e12
- Editing the plan when it is wrong: not addressed. ^e13

### PR

- Neither the command nor incremental-implementation mentions a branch or a pull request (silent). ^e14

### Increment discipline (incremental-implementation)

- Implement, test, verify, commit per slice; build and tests stay green between slices; scope discipline: note out-of-scope issues, do not fix. ^e15
- Asserted: "Bugs compound. A bug in Slice 1 makes Slices 2-5 wrong." Unmeasured. ^e16

## Limits

- History: auto added 2026-06-06 (3af91501); review fixes added baseline check, explicit approval and resume contract; 2026-07-16 added the source-spec guard.
