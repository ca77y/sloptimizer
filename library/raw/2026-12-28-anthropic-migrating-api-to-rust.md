---
title: "Migrating our Messages API to Rust (Anthropic)"
type: raw
summary: "Agent-driven production migration steered by verification loops, human pull request review and a memory loop; no up-front execution plan is described."
tags: [claude, harness-design, long-running-agents, verification]
source: https://www.anthropic.com/engineering/migrating-api-to-rust
accessed: 2026-12-28
published: 2026-11-25
---

# Migrating our Messages API to Rust

Source: <https://www.anthropic.com/engineering/migrating-api-to-rust>, accessed 2026-12-28 (served under `/research/`). Published: Nov 25, 2026. Version or date it applies to: migration run April to September 2026.

## Summary

The work list comes from a verifier (shadowed production differences), not from a plan. Humans gate fixes and turn corrections into standing rules.

## Key evidence

- A script grouped difference records and alerted a coordinating Claude only on a new kind; the coordinator assigned a worker to own it and opened a Slack thread where engineers could follow and steer. ^e1
- A fix crossed from sandbox to production only after PR review, so engineers reviewed proposed fixes rather than guesses, and judged bug versus deliberate change. ^e2
- Observed failure: an agent proposed a throwaway shortcut that passed the local verifier; an engineer rejected it. "A verifier can tell an agent whether the outputs matched, but not whether the fix is good enough to ship." ^e3
- Corrections were saved to memory and, after engineer approval, to CLAUDE.md, tests, lints and a merge check. ^e4
- Observed failure: an audit of Claude-ported tests found more than 100 weakened assertions. ^e5
- Measured: tests about 98% passing in April while only about a quarter of production inputs matched; final CPU per request about 70% lower, median time to first token about 20% lower. ^e6
- Stated lesson: put human judgment into what counts as correct and leave the path to Claude (asserted from this project). ^e7

## Limits

Says nothing about a plan document's contents, detail or upkeep. Interactive team setting, not unattended.
