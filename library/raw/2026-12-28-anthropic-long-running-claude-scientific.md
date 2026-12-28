---
title: "Long-running Claude for scientific computing (Anthropic)"
type: raw
summary: "Multi-day Claude Code work steered by a CLAUDE.md plan iterated with the human, a CHANGELOG.md progress file, a test oracle and git."
tags: [claude, planning, long-running-agents, session-handoff, verification]
source: https://www.anthropic.com/research/long-running-claude
accessed: 2026-12-28
published: 2026-03-23
---

# Long-running Claude for scientific computing

Source: <https://www.anthropic.com/research/long-running-claude>, accessed 2026-12-28. Published: Mar 23, 2026, by Siddharth Mishra-Sharma. Version or date it applies to: Claude Opus 4.6 in Claude Code.

## Summary

A worked example (a differentiable cosmology solver): the human and Claude iterate on a plan in `CLAUDE.md`, then the agent runs for days with occasional check-ins.

## Key evidence

- Most human time goes into instructions stating deliverables and context, kept in root `CLAUDE.md` as "the overall plan"; it was iterated with Claude "until the plan seemed satisfactory", after an initial attempt, and records goals, design decisions and an accuracy target (0.1% against a reference). ^e1
- "Crucially, Claude can edit these instructions as it works". ^e2
- `CHANGELOG.md` is the progress file and long-term memory: current status, completed tasks, failed approaches with reasons, accuracy tables, known limitations. Without failed approaches "successive sessions will re-attempt the same dead ends" (asserted). ^e3
- A test oracle (reference implementation, quantifiable objective or test suite) is what lets long autonomous work know it is progressing. ^e4
- Commit and push after every meaningful unit; tests before every commit. ^e5
- Human oversight is "occasional rather than continuous": plan review up front, then watching commits, attaching to tmux to steer or re-prompt. ^e6
- Claimed failure: "agentic laziness", stopping before the whole task; a Ralph loop re-prompts until a completion promise or max iterations. ^e7
- Reported from one project, not controlled: a few days to reach sub-percent agreement with the reference; gaps included testing at one parameter point for a while and hours lost on bugs a domain expert would spot. Not production grade. ^e8

## Limits

Silent on a fixed plan format or length, and on what the agent does when the plan itself is wrong and no human is present, beyond being able to edit its instructions. Single case study.
