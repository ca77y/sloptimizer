---
title: Superpowers finishing-a-development-branch skill and code-reviewer prompt
type: raw
summary: How a Superpowers run ends (merge, PR or keep, chosen by the human) and what the final whole-branch reviewer is told.
tags: [agent-execution, code-review, superpowers]
source: https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/finishing-a-development-branch/SKILL.md
accessed: 2026-12-28
published: unknown
---

# Superpowers finishing-a-development-branch skill and code-reviewer prompt

Source: <https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/finishing-a-development-branch/SKILL.md>, accessed 2026-12-28. Also read <https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/requesting-code-review/code-reviewer.md>. Published: unknown. Version or date it applies to: commit `522986da`.

## Summary

The run ends with a green suite and a menu the human answers; a PR is one option, not automatic. The final reviewer judges against plan and spec, read-only.

## Key evidence

- With a green suite the agent offers: merge locally, push and create a PR, or keep the branch; "the integration decision is theirs". ^e1
- A PR option pushes the plan's one branch and copies deferred minors and parked findings into the PR description under "Deferred items". ^e2
- Uncommitted files are never deleted without the human's answer; with no answer (including non-interactive) the worktree is kept. ^e3
- The skill states no no-answer default for the merge/PR/keep menu itself (silent). ^e4
- Final reviewer checks plan alignment, code quality, architecture, testing and production readiness, and says if the plan itself is wrong. ^e5
- It treats the spec as "a vision document" (silence is not permission) and lists behaviors it "Declined to judge", which the executor must rule on. ^e6
- It is read-only and may not dispatch subagents; it returns Critical/Important/Minor issues and a merge verdict. ^e7

## Limits

- One branch per plan is implied by the executor skills; neither file states a one-PR-per-plan rule.
