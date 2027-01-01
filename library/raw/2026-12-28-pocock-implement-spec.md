---
title: Matt Pocock's implement-spec skill, its docs page and recent changes
type: raw
summary: How implement-spec orchestrates fresh subagents over a ticket graph onto one integration branch, its review and PR close-out, and its reported failures.
tags: [agent-skills, multi-agent, context-management, code-review]
source: https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/implement-spec/SKILL.md
accessed: 2026-12-28
published: unknown
---

# implement-spec

Source: <https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/implement-spec/SKILL.md>, accessed 2026-12-28. Published: unknown. Applies to: commit `a4351dd7` (2026-12-27); last change to this file `f72828b` (2026-12-05). Also read: [docs/engineering/implement-spec.md](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/docs/engineering/implement-spec.md), the file's commit history, and the unreleased changesets `.changeset/implement-spec-*.md` and `implementer-fresh-per-ticket.md`.

## Summary

A user-invoked orchestrator: one session reads the spec and tickets as a task graph, delegates each ticket to a fresh subagent in its own worktree, merges onto one integration branch, reviews once, and closes out.

## Key evidence

Inputs and execution

- Needs a spec with tickets and a configured tracker. Goal: "the entire spec implemented on a single **integration branch**, with every ticket resolved". ^e1
- "The tickets are not a list of steps. They are a **task graph** with blocking relationships between them." Ready tickets (the frontier) run concurrently, implementers in the background. ^e2
- "Delegate all hands-on work, including debugging, to subagents, each started with a fresh context window." The changeset gives the reason: so the parent's context lasts the whole spec. ^e3
- Communication is sparse, through "context pointers" (spec, tickets, research notes, commits), without duplicating them. ^e4
- Optional exploration subagent saves markdown notes outside the repo for later subagents. ^e5
- Each implementer gets its own worktree and branch, confirms it is based on the integration branch (resetting if not), calls `tdd`, and merges the integration tip into its branch before reporting done. A merger subagent lands each result. A fresh implementer per ticket (changed 2026-10-29 and in a changeset). ^e6

Review and PR

- After all tickets: `code-review` on the integration branch, all findings fixed by one fresh implementer. The skill states no re-review and no stop rule after that fix. ^e7
- A draft PR is opened only if the tracker closes work through PRs or the user asks, after the first merge; at the end its body is rewritten (closing references kept), the review reports are commented on it and it is marked ready. Otherwise tickets are resolved and the branch reported. Worktrees are cleaned up. ^e8
- Human review: none during the run. Docs: "you no longer read each ticket's work as it lands; you review the integration branch at the end." The run's output "is a draft that the review completes, not something to ship on its own." ^e9

Plan wrong, blocked, resume

- The SKILL.md says nothing about a failing or blocked subagent, a wrong spec or ticket, merge conflicts, asking the user, updating the spec or tickets, or resuming an interrupted run (absence in the file). ^e10
- Docs: no interactive seam-agreement step exists here, so seams must be named in the spec or tickets. ^e11
- Docs: the run is for watched-and-steerable use; for truly AFK work a deterministic loop (Sandcastle, a script, CI) "is faster, cheaper, and more reliable, because no agent makes the orchestration decisions" (asserted, not measured). This differs from the author's v1.3 announcement, which calls it a good way to start with AFK work, and from his walkthrough, where he runs it AFK. ^e12

Reported failure modes (from the docs page; user reports, none controlled)

- One user reported a five-ticket feature where "the review and fix loop took roughly four hours"; running `code-review` mid-run makes unbuilt tickets read as failures and get built. The skill "doesn't yet say when to stop after that fix". ^e13
- Parallel implementers collide: one user's web and mobile tickets added the same string as `blockedSince` and `blockedOn`. Blocking edges are "a guess about which files each ticket will touch". ^e14
- On GitHub the blocked-by count drops only when a blocker closes, usually at PR merge, so the orchestrator should track merged tickets itself. ^e15
- Tests needing untracked files can be silently skipped inside a worktree and report green. ^e16
- Early versions' implementers did not inherit `/tdd`; now fixed. ^e17
- On a harness that runs subagents one at a time it is "only a slower `implement`" (asserted). ^e18

## Limits

No measurement of quality, cost or speed against `implement`. The user reports are not linked.
