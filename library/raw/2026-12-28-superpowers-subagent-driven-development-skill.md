---
title: Superpowers subagent-driven-development skill and references
type: raw
summary: "Superpowers' per-task implementer and reviewer subagents, fix loop, ledger resume, and how blocked or wrong-plan cases are decided without a human outside four stop conditions."
tags: [agent-execution, long-running-agents, plan-review, superpowers]
source: https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/subagent-driven-development/SKILL.md
accessed: 2026-12-28
published: unknown
---

# Superpowers subagent-driven-development skill and references

Source: <https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/subagent-driven-development/SKILL.md>, accessed 2026-12-28. Also read at the same commit, same directory: `implementer-prompt.md`, `task-reviewer-prompt.md`, `references/{fix-loop,handling-reports,resuming,preflight,final-review,cannot-verify}.md`. Published: unknown. Version or date it applies to: commit `522986da`.

## Summary

A controller dispatches one fresh implementer per task with a brief file, has a fresh reviewer give spec and quality verdicts, loops fixes up to five rounds, then adjudicates itself. State lives in a git-ignored ledger. It runs without human check-ins except four stop conditions.

## Key evidence

### Who executes, what each sees

- "Fresh subagent per task + task review (spec + quality) + broad final review". Subagents never inherit session history. ^e1
- The implementer gets a brief holding the plan header and that task's text only, plus interfaces and decisions from earlier tasks; "Never make a subagent read the whole plan file." Exact values appear only in the brief. ^e2
- Implementation subagents are never run in parallel. Implementers and reviewers may not spawn subagents. ^e3
- Model per role: least powerful that can do it; final review on the most capable; mid-tier floor for reviewers and for implementers working from prose. Claim (asserted): cheapest models often take 2-3x the turns. ^e4
- The skill says to use the cheapest tier "When the task's plan text contains the complete code to write", though current writing-plans asks for signatures and tests, not bodies. ^e5

### Review

- Before Task 1 a pre-flight scan writes a table (tasks sharing files or interfaces; each task's self-agreement; mandates the review rubric calls defects) and rules on each; no human is asked. ^e6
- After each task a reviewer gets brief, implementer report, diff package and global constraints; it must not trust the report and reports plan-mandated defects as Important. The controller may not tell it what to ignore. ^e7
- Fix loop: rounds 1-3 resume the implementer, rounds 4-5 use a fresh one on a stronger model, each with a scoped re-review; maximum five rounds per task. ^e8
- At the cap the controller adjudicates each open finding: park with a ruling, or, if load-bearing or a plan defect, rule on the smallest unblocking change. ^e9
- Final whole-branch review, then one fix subagent for all findings and exactly one scoped re-review; no second wave; residual load-bearing findings surface when options are presented. ^e10

### State and resume

- Ledger `progress.md` in a per-plan git-ignored workspace records completions, fix rounds, rulings, parked findings and deferred minors. ^e11
- On resume, completed tasks are not re-dispatched; a task whose last line is a fix round resumes at the next round. ^e12
- Reported from use: "controllers that lost their place have re-dispatched entire completed task sequences — the single most expensive failure observed." No number given. ^e13
- The controller rereads the fix-loop reference before every round because memory of it does not survive compaction. ^e14

### Plan wrong or blocked, nobody there

- "A running plan does not wait on a human." Asserted trade-off: "A wrong ruling costs rework your human partner can see and undo; a session parked on a question costs their whole day". ^e15
- Stops only for irreversible/destructive, security-sensitive, outside-worktree side effects, or a plan so broken every path is a guess. ^e16
- Implementer statuses: DONE, DONE_WITH_CONCERNS, NEEDS_CONTEXT, BLOCKED. For BLOCKED the controller adds context, uses a stronger model, splits the task, or rules on a plan correction; it never retries unchanged. ^e17
- The implementer is told to ask questions and escalate rather than guess; the controller, not the human, answers. ^e18

### End

- Final message lists all rulings and deferred minors with cost if wrong; workspace is deleted; finishing-a-development-branch follows. Plan is not updated to match what was built (no instruction found). ^e19

### Claimed benefits

- Asserted: fresh context per task avoids context pollution and preserves the controller's context. ^e20
- Reported from use: a dispatch reached 42k characters, 99% pasted history; per-finding final fixers cost more than all tasks combined; worker-spawned reviewers duplicated the controller's review. ^e21

## Limits

- `re-review-prompt.md`, `references/batching.md`, `references/branch-guard.md` and the scripts were not read.
