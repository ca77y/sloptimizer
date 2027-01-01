---
title: Superpowers brainstorming skill and builder check
type: raw
summary: The design-approval gate that precedes a Superpowers plan, the design doc's contents and location, and the fresh-subagent builder check.
tags: [planning, plan-review, specifications, superpowers]
source: https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md
accessed: 2026-12-28
published: unknown
---

# Superpowers brainstorming skill and builder check

Source: <https://github.com/obra/superpowers/blob/522986dabe61efd8bee711a6ffe30df679cf6195/skills/brainstorming/SKILL.md>, accessed 2026-12-28. Also read `builder-check-prompt.md` in the same directory. Published: unknown. Version or date it applies to: commit `522986da`.

## Summary

Nothing is built until the human approves a design; then writing-plans runs. Large designs are first read by a fresh subagent posing as the builder.

## Key evidence

- Order before implementing: approaches message and the human picks one; design doc; human approval; invoke writing-plans. ^e1
- Sizing: a change shown whole in a message gets no design doc and no plan; a small change gets a short doc; a project gets the full one. ^e2
- The full design covers intent and why; goals, non-goals, anti-goals; constraints; approaches with the pick and reason; decided parts of the how; what is left to the builder. ^e3
- It goes in `docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md`, committed by path; user preference overrides. ^e4
- Builder check (projects only): a fresh subagent "who will not be able to talk to the person who wrote it" lists only questions whose wrong guess would matter. The agent answers, decides minor ones (marked as its own), and brings the human the rest in one round. ^e5
- Hard gate: "Nothing gets built until your human partner approves the design"; exceptions are an explicit opt-out of questions and an approved throwaway spike. ^e6
- If the work grows mid-task, stop, say so and step up a size. Multiple independent projects are brainstormed one at a time. ^e7
- Asserted: the design should let a builder plan "without going back to your human partner". No measurement in this file. ^e8

## Limits

- Question-style guidance and the visual companion are not captured. Silent on resume and execution.
