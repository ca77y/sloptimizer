---
title: Matt Pocock's walkthrough of shipping a 21,000-line feature with his skills
type: raw
summary: The author's one-feature account of grilling, prototype, spec and nine sub-issues, AFK implement-spec, review and retro, with a few counts.
tags: [agent-skills, planning, multi-agent, human-review]
source: https://www.aihero.dev/watch-me-ship-a-21-000-line-feature-with-mattpocock-skills~ez95n
accessed: 2026-12-28
published: unknown
---

# Watch me ship a 21,000-line feature

Source: <https://www.aihero.dev/watch-me-ship-a-21-000-line-feature-with-mattpocock-skills~ez95n> (read as `.md`), accessed 2026-12-28. Published: unknown (page states updated 2026-12-21). Applies to: the skills around December 2026. Text version of a video; the video was not watched.

## Summary

A first-party case study on the author's own repo, told by him.

## Key evidence

- Start choice: grill-with-docs, falling back to wayfinder if it grows, to avoid wayfinder's overhead. ^e1
- The spec came out as a GitHub issue "with around 47 user stories", implementation decisions, out-of-scope, a prototype link "and nine sub-issues that can run in parallel". He calls the spec a destination document. ^e2
- "By implementation, I'm trying to give the agent no decision space." ^e3
- After writing the spec and tickets he compacts, then runs `implement-spec` AFK. Compacting just after turning the conversation into a document is "almost free" (asserted). ^e4
- Result: a PR of about 21,000 lines; automated review found one hard violation and a couple of cases of scope creep (one run, reported). ^e5
- He then asked the agent to split it into stacked diffs, two-way doors ending in one one-way door, with a feature flag. That split is a manual request, not part of `implement-spec`. ^e6
- Human review is of "the system" that produced the code: he does not think every line needs review, and calls review mandatory only on the one-way door (a schema migration). ^e7
- Retro over 30-odd transcripts and 12 review comments: all 12 had one root cause, standards that did not cover them and docs teaching the opposite. Comment lines were 18% of the feature against a 12% repo average (counts from this one run). ^e8
- A prototype subagent reopened at about 260k tokens was "deep into its dumb zone"; he would have preferred a fresh one. The degradation is now, for him, more cost than hallucination (opinion). ^e9
- He is most involved in alignment at the start and standards at the end; QA comes after, and the article does not report its results. ^e10
- The article does not say how long the run took, what it cost, whether anything blocked, or whether the spec had to change. ^e11

## Limits

A single self-reported run by the skills' author, who sells courses on them; no comparison or control.
