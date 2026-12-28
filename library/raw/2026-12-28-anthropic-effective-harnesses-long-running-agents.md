---
title: "Effective harnesses for long-running agents (Anthropic)"
type: raw
summary: "Anthropic's initializer/coding-agent harness: a JSON feature list, progress file, init.sh and git carry state across fresh context windows, one feature per session."
tags: [claude, harness-design, long-running-agents, session-handoff, verification]
source: https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents
accessed: 2026-12-28
published: 2025-11-26
---

# Effective harnesses for long-running agents

Source: <https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents>, accessed 2026-12-28 (served under `/research/`). Published: Nov 26, 2025, by Justin Young. Version or date it applies to: Claude Agent SDK with Opus 4.5.

## Summary

The "plan" is not a design document but a feature list plus handoff artifacts. An initializer agent (first context window) expands the user's prompt into them; each later coding session reads them, picks one unfinished feature, tests it end to end, commits and logs.

## Key evidence

### What the plan holds, detail, location
- Initializer outputs: an `init.sh` script, a `claude-progress.txt` log of what agents have done, an initial git commit, and a feature requirements file. ^e1
- The feature file expands the user's initial prompt; for a claude.ai clone "over 200 features", all initially marked failing. ^e2
- Each entry is JSON: `category`, `description` (one user-visible behaviour), `steps` (verification steps), `passes` boolean. No design, architecture, file or interface sections are described. ^e3
- The artifacts live as files in the project directory, under git. ^e4

### Review
- Silent: no human review of the feature list, progress notes or commits, at any point. ^e5

### Staying true, resuming
- Coding agents may change only the `passes` field: "It is unacceptable to remove or edit tests because this could lead to missing or buggy functionality." ^e6
- JSON was chosen after experimentation because "the model is less likely to inappropriately change or overwrite JSON files compared to Markdown files." (reported from use, not quantified) ^e7
- Each session: `pwd`; read git log and progress file; read the feature list and choose the highest-priority unfinished feature; start the server via `init.sh`; run a basic end-to-end test before new work. ^e8
- Each session ends with a descriptive git commit and a progress summary; git also lets the model revert bad changes. ^e9
- "Clean state" means code fit to merge to main: no major bugs, orderly, documented. ^e10
- The key insight is letting a fresh context understand the state of work quickly, "accomplished with the claude-progress.txt file alongside the git history." ^e11

### When the plan is wrong
- Silent on a wrong, contradictory or infeasible feature, and on escalation; the instruction forbids editing or removing entries. Only broken code is covered: fix existing bugs first. ^e12

### Executor
- One agent harness with two different first prompts: "The system prompt, set of tools, and overall agent harness was otherwise identical." Whether multi-agent designs do better is left as an open question. ^e13

### Claimed benefits and failure modes (all reported from internal experiments; no numbers, trial counts or comparisons)
- Failure: trying to one-shot the app, running out of context mid-feature, leaving undocumented half work; compaction "doesn't always pass perfectly clear instructions to the next agent." ^e14
- Failure: a later agent sees progress and declares the project done. ^e15
- Failure: compaction "isn't sufficient"; even Opus 4.5 looped across context windows "will fall short of building a production-quality web app" from a high-level prompt. ^e16
- Benefit: working one feature at a time "turned out to be critical". ^e17
- Benefit: progress file and commits "increased efficiency" by removing guesswork, saving tokens each session. ^e18
- Failure: marking features complete without end-to-end testing; browser automation tools "dramatically improved performance". ^e19
- Remaining limit: vision and browser-tool gaps (e.g. native alert modals invisible through Puppeteer MCP) left those features buggier. ^e20

## Limits

Demo optimised for full-stack web apps; generalisation is listed as future work. A later Anthropic post says this harness "required the user to provide a detailed spec upfront", while this post describes a high-level prompt the initializer expands (see the harness-design note).
