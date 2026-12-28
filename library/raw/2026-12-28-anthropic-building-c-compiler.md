---
title: "Building a C compiler with a team of parallel Claudes (Anthropic)"
type: raw
summary: "Looping agents with no orchestrator or high-level plan, coordinated by task lock files, progress docs and high-quality tests."
tags: [claude, harness-design, long-running-agents, session-handoff, verification]
source: https://www.anthropic.com/engineering/building-c-compiler
accessed: 2026-12-28
published: 2026-02-05
---

# Building a C compiler with a team of parallel Claudes

Source: <https://www.anthropic.com/engineering/building-c-compiler>, accessed 2026-12-28 (served under `/research/`). Published: Feb 5, 2026, by Nicholas Carlini. Version or date it applies to: Claude Opus 4.6, Claude Code.

## Summary

A counterpoint to plan-driven harnesses: a bash loop restarts Claude Code sessions, each picking the next obvious problem, with tests doing the steering.

## Key evidence

- The agent prompt states the problem and asks Claude to break it into pieces, track its work and choose what is next. ^e1
- No orchestrator and no process for managing high-level goals: "I leave it up to each Claude agent to decide how to act." ^e2
- Task claims are lock files in `current_tasks/`, synchronised through git. ^e3
- Agents keep READMEs and progress files updated for orientation; when stuck, Claude often keeps a doc of failed approaches and remaining tasks. ^e4
- The human drafted the goal and some design constraints (e.g. SSA IR) without saying how. ^e5
- "it's important that the task verifier is nearly perfect, otherwise Claude will solve the wrong problem." ^e6
- Measured, one project: nearly 2,000 sessions, about $20,000, 2 billion input and 140 million output tokens, about 100,000 lines; 99% pass rate on most compiler test suites. ^e7
- Observed failures: new features frequently broke existing ones; on one monolithic task (Linux kernel) parallel agents all hit and overwrote the same bug until a GCC oracle split it. ^e8
- Author's caution: "it is easy to see tests pass and assume the job is done, when this is rarely the case." ^e9

## Limits

Silent on a plan document, plan review, and a wrong plan. No comparison with a planned or single-agent run.
