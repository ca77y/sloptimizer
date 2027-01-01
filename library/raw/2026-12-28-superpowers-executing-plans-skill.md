---
title: Superpowers executing-plans skill
type: raw
summary: "How Superpowers executes a plan inline in one session, with a ledger for resume, rulings instead of stops in all but four cases, and one final review."
tags: [agent-execution, long-running-agents, superpowers]
source: https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/executing-plans/SKILL.md
accessed: 2026-12-28
published: unknown
---

# Superpowers executing-plans skill

Source: <https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/executing-plans/SKILL.md>, accessed 2026-12-28. Published: unknown. Version or date it applies to: commit `522986da` (v7.1.0 era).

## Summary

The session implements every task itself without pausing, keeps progress in a git-ignored ledger, decides plan defects itself and records each decision as a ruling, and buys one fresh-context review of the whole branch at the end.

## Key evidence

### Who executes

- The session is the only implementer: no subagent or reviewer per task, one fresh review of the whole branch at the end. Stated reason: subagent-driven pays for a fresh implementer and reviewer per task, "each re-reading the codebase from zero". ^e1
- Work runs in an isolated workspace; on `main`/`master` the agent branches before the first edit without asking. ^e2
- "Execute all tasks from the plan without stopping." ^e3

### Keeping it true and resuming

- Each plan has a git-ignored directory `<repo-root>/.superpowers/sdd/<plan-basename>/` holding ledger `progress.md`, task briefs and review packages; it is shared with subagent-driven-development, so executors can be swapped mid-plan. ^e4
- "Conversation memory does not survive compaction." Tasks with a `Task <N>: complete` ledger line are not redone; after compaction the agent trusts ledger and `git log` over recollection. ^e5
- `git clean -fdx` destroys the ledger; completed tasks can be recovered from git, but rulings and deferred minors are lost. ^e6
- The agent reads the plan once, creates a todo per task, and reads a per-task brief (script `task-start`) instead of the whole plan. ^e7
- A `task-done` script runs the task's test command and appends the completion line (commits, command, exit, summary, log) only if tests pass. ^e8
- Before Task 1, the agent scans for conflicts between tasks using the Interfaces blocks, one ledger row per shared interface, and rules on each with the spec as binding authority. ^e9
- The skill does not instruct editing the plan file or ticking its checkboxes; progress and deviations go in the ledger (silent). ^e10

### Plan wrong or blocked, nobody there

- "**Rulings, not stalls.** Conflicts, ambiguities, plan defects — decide them." Each is ledgered as what was decided, why, and what it costs if wrong. Authority order: spec, then plan, then the agent's judgment. ^e11
- If the plan is wrong (contradicts spec, mismatched interface, command that cannot work), the agent makes the smallest change satisfying the spec, ledgers it and continues. ^e12
- Only four things stop it: an irreversible or destructive operation; a security-sensitive action; a side effect outside the worktree that norms say to ask about (merge, push to a shared branch, publish); a plan "so broken that every path forward is a guess". For these it stops and asks. ^e13
- What happens after stopping when nobody answers is not stated (silent). ^e14

### Review and end

- Before final review the agent runs the plan's closing checks, then dispatches a fresh reviewer on the most capable model with the diff package, plan, spec, Review Focus and rulings; without a subagent tool it self-reviews and says so. ^e15
- Critical and Important findings get one fix pass, each with a failing-then-passing test and a green suite, no re-review; Minor findings are deferred and listed. The agent re-grades severity by user effect. ^e16
- The final message lists every ruling and deferred minor ("the only place the decisions you took on your human partner's behalf — and the findings you chose not to act on — reach them"); the workspace is deleted and finishing-a-development-branch follows. ^e17
- Human code review during execution: none; no check-ins between tasks. ^e18

### Claimed benefits and failure modes

- Asserted: a fully specified plan makes inline execution "transcription plus testing", so a mid-tier model suffices, with the most capable model only for final review. ^e19
- Asserted: on long plans later tasks may run on a compacted context ("the last tasks get the least of you"); prefer subagent-driven then. ^e20
- Asserted: an executor that loses its place re-implements committed tasks. No numbers in this file. ^e21

## Limits

- Release notes hold the measurements for the branch rule and the rebuild of this skill.
