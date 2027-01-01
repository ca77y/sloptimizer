---
title: "Autonomous coding quickstart (anthropics/claude-quickstarts)"
type: raw
summary: "Source of Anthropic's two-agent demo: initializer and coding prompts around feature_list.json and claude-progress.txt, and the loop in agent.py."
tags: [claude, harness-design, long-running-agents, session-handoff, verification]
source: https://github.com/anthropics/claude-quickstarts/tree/main/autonomous-coding
accessed: 2026-12-28
published: unknown
---

# Autonomous coding quickstart

Source: <https://github.com/anthropics/claude-quickstarts/tree/main/autonomous-coding>, accessed 2026-12-28. Published: unknown. Version or date it applies to: `main` on the access date; README default model `claude-sonnet-4-5-20250929`. Files read: `README.md`, `agent.py`, `prompts/initializer_prompt.md`, `prompts/coding_prompt.md`.

## Summary

The companion code to "Effective harnesses for long-running agents". The human-written `app_spec.txt` is the input; the initializer derives 200 test cases from it; each later session implements one and flips `passes`.

## Key evidence

### Plan contents and detail
- Input is `app_spec.txt`, a complete specification the initializer reads and copies into the project. ^e1
- `feature_list.json` is called "the single source of truth for what needs to be built": minimum 200 entries, "functional" and "style" categories, a mix of 2-5 step and 10+ step tests with at least 25 of 10+ steps, ordered by priority, all `passes: false`, covering every spec feature. ^e2
- Project directory holds `feature_list.json`, `app_spec.txt`, `init.sh`, `claude-progress.txt`, git history. ^e3

### Review
- No prompt asks for human review or approval. The README offers Ctrl+C to pause and rerun to resume. ^e4

### Staying true, resuming
- Coding prompt opens: "This is a FRESH context window - you have no memory of previous sessions", then mandates `pwd`, `ls`, reading the spec, the head of the feature list, the progress file, `git log`, and counting failing tests. ^e5
- Before new work, rerun 1-2 core passing tests; on any issue set that feature back to `passes: false` and fix first. ^e6
- "YOU CAN ONLY MODIFY ONE FIELD: \"passes\""; never remove, edit, combine or reorder tests. Initializer: "IT IS CATASTROPHIC TO REMOVE OR EDIT FEATURES IN FUTURE SESSIONS." ^e7
- Progress notes record what was done, which tests, issues found or fixed, what to do next, and status such as "45/200 tests passing". ^e8

### When the plan is wrong
- Silent: no instruction for a wrong or impossible test, and no escalation path; the edit ban applies unconditionally. ^e9

### Executor and loop
- Initializer runs once, chosen only when `feature_list.json` is absent; every later session gets the coding prompt with a new client (fresh context), after a 3 second delay; one agent at a time. ^e10
- In `agent.py` the loop breaks only at `--max-iterations`; it has no check that all tests pass, despite printing "will run until completion". A session error retries with a fresh session. ^e11

### Claims
- README timing estimates: first session several minutes (the code's own message says 10-20+ minutes); each coding session 5-15 minutes; full 200 features "many hours". Estimates, no measurements. ^e12

## Limits

A minimal demo. The coding prompt contradicts itself on size of a session ("Complete at least one feature perfectly" alongside "You have unlimited time"). `client.py`, `security.py`, `progress.py`, `app_spec.txt` were not read.
