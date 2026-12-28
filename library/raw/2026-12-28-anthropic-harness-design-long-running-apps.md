---
title: "Harness design for long-running application development (Anthropic)"
type: raw
summary: "Planner, generator and evaluator harness: a high-level product spec, per-sprint contracts in files, separate QA; later simplified by dropping sprints on a newer model."
tags: [claude, planning, harness-design, long-running-agents, session-handoff, verification]
source: https://www.anthropic.com/engineering/harness-design-long-running-apps
accessed: 2026-12-28
published: 2026-03-24
---

# Harness design for long-running application development

Source: <https://www.anthropic.com/engineering/harness-design-long-running-apps>, accessed 2026-12-28 (served under `/research/`). Published: Mar 24, 2026, by Prithvi Rajasekaran. Version or date it applies to: V1 on Claude Opus 4.5; V2 on Opus 4.6; Claude Agent SDK.

## Summary

A planner turns a 1-4 sentence prompt into an ambitious but high-level spec. In V1 the generator works in sprints, agreeing a "sprint contract" with an evaluator before coding, and the evaluator tests the running app. V2 removed sprints and ran QA in passes after long build rounds.

## Key evidence

### Plan contents and detail
- Planner: 1-4 sentence prompt to full product spec, "ambitious about scope", about "product context and high level technical design rather than detailed technical implementation". ^e1
- Reason given (a concern, not tested): granular technical detail that is wrong "would cascade into the downstream implementation"; constrain deliverables and let agents find the path. ^e2
- Appendix example spec: Overview (what it is, modules, audience), then numbered Features, each with rationale, user stories and data model; the appendix is truncated. The planner also wrote a visual design language and was asked to add AI features. The RetroForge spec had 16 features over ten sprints. ^e3
- Sprint contract: generator proposes what it will build and how success is verified, evaluator reviews, they iterate to agreement, before code. It bridged "user stories and testable implementation". Sprint 3's contract had 27 criteria. ^e4

### Location, handoff
- "Communication was handled via files: one agent would write a file, another agent would read it and respond". Git was used for version control. File names and layout are not given. ^e5

### Review
- Reviewers are agents: the evaluator reviews each contract before the sprint and grades each sprint against hard per-criterion thresholds (product depth, functionality, visual design, code quality). ^e6
- Silent on any human review of spec or contracts during a run; the stated aim was building "without human intervention". The human reviewed outputs and evaluator logs between runs to tune prompts. ^e7

### Staying true, resuming
- Earlier harness used context resets with a structured handoff; with Sonnet 4.5 "context anxiety" made compaction alone insufficient. With Opus 4.5 resets were dropped: one continuous session with automatic compaction. ^e8
- Silent on the spec being updated during a run or on a progress file in this harness. ^e9

### When the plan is wrong
- Silent on a wrong spec or an unmeetable criterion and on escalation. A failed sprint returns detailed feedback to the generator; in frontend runs the generator could refine or pivot direction. ^e10

### Executors
- Three agent roles. Without a planner the generator "under-scoped" and built without speccing first (observed, not quantified). ^e11

### Measured
- Same game-maker prompt, one run each: solo 20 min, $9; full V1 harness 6 hr, $200. Quality judged by the author: solo's core play mode was broken, harness's worked with rough edges. ^e12
- V2 on a DAW prompt, one run: 3 h 50 min, $124.70; planner 4.7 min, $0.46; three build rounds and three QA rounds. No solo baseline for this prompt. ^e13

### Reported from use
- Agents praise their own work; separating judge from worker is "a strong lever", and tuning a skeptical evaluator is easier than a self-critical generator. ^e14
- "Out of the box, Claude is a poor QA agent": it found issues then talked itself into approving, and tested superficially; several tuning rounds were needed, and bugs still slipped. ^e15
- V2 removed the sprint construct on Opus 4.6; the generator ran over two hours coherently. The evaluator "is not a fixed yes-or-no decision. It is worth the cost when the task sits beyond what the current model does reliably solo." ^e16
- QA in V2 still caught stubbed or display-only features against the spec. ^e17
- Every harness component "encodes an assumption about what the model can't do on its own", which goes stale as models improve; cutting radically failed, removing one at a time worked. ^e18

## Limits

Single runs, one author's judgment, no variance or repeated trials. Sprint contracts are described only for V1; V2 removes the sprint construct and the post does not say whether any contract remained. Says the earlier harness "required the user to provide a detailed spec upfront", which differs from that post's "high-level prompt" framing.
