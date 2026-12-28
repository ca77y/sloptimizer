---
title: Matt Pocock's wayfinder skill, its docs page and tracker operations
type: raw
summary: The wayfinder decision map (sections, ticket types, claiming, fog, resuming from the tracker) and its reported failure modes.
tags: [agent-skills, planning, task-decomposition, context-management]
source: https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/wayfinder/SKILL.md
accessed: 2026-12-28
published: unknown
---

# wayfinder

Source: <https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/wayfinder/SKILL.md>, accessed 2026-12-28. Published: unknown. Applies to: commit `a4351dd7` (2026-12-27). Also read: [docs/engineering/wayfinder.md](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/docs/engineering/wayfinder.md) (also on <https://www.aihero.dev/skills-wayfinder>, shown as updated 2026-08-24), the "Wayfinding operations" sections of the GitHub and local tracker templates under `skills/engineering/setup-matt-pocock-skills/`, and the unreleased `wayfinder-*` changesets. Formerly `decision-mapping`, renamed in v1.1.

## Summary

For efforts too big for one session whose route is unclear: a shared map issue with child decision tickets, resolved one per session. It plans, and hands off to `to-spec`.

## Key evidence

The map, section by section

- Destination: what reaching the end looks like (spec, decision or change), "One or two lines", named first. ^e1
- Notes: domain, skills every session should consult, standing preferences. ^e2
- Decisions so far: one gist line and link per closed ticket. The map "is an **index**, not a store": a decision lives only in its ticket. ^e3
- Not yet specified ("fog of war"): in-scope questions that cannot yet be stated precisely. Test: can you state the question now, not answer it. ^e4
- Out of scope: work ruled beyond the destination; its ticket is closed and never returns unless the destination is redrawn. ^e5

Tickets and detail

- A ticket body is a `## Question`, "sized to one 100K token agent session"; assets are linked, not pasted. ^e6
- Types: research (AFK, subagent, always blocks a grilling ticket), prototype (human in the loop), grilling (human, the default), task (manual work that unblocks a decision). "the agent never stands in for the human's side". ^e7
- "Plan, don't do": "produce decisions, not deliverables", unless the map's Notes override it. ^e8

Where kept

- A tracker issue labelled `wayfinder:map` with child issues; local markdown (`.scratch/<effort>/map.md` plus `issues/`) if no tracker. ^e9

Staying true and resuming

- Each session loads the map at low resolution, takes the named ticket or the first frontier ticket, claims it by assignment before any work (local: `Status: claimed`), and zooms into related tickets on demand. ^e10
- Resolve: comment the answer, close the issue, add a line to Decisions so far; then add new tickets, graduate fog, move beyond-scope tickets out, and "If the decision invalidates other parts of the map, update or delete those tickets." ^e11
- "never resolve more than one ticket per session", except research. Other sessions may edit the tracker concurrently. ^e12
- When no frontier tickets remain and fog is left, the agent asks the user how to turn it into tickets; the map is not done until it is empty. ^e13
- If the opening grilling surfaces no fog, no map is made; the agent asks how to proceed. ^e14

Blocked or wrong with nobody there

- Resolution of human-in-the-loop tickets requires the human; there is no unattended fallback for them. A task ticket the agent cannot do alone becomes a checklist for the human. Behaviour when a session is otherwise blocked is not specified. ^e15
- Docs, on a closed decision that turns out wrong: "There is no official guidance, and the agent's default is unhelpful. It tends to design around the bad decision instead of challenging it"; the human must say what changed. ^e16

Review and handoff

- Humans take part in grilling and prototype tickets and can read the map and frontier in the tracker UI. No separate review of the finished map is defined. ^e17
- Execution is not done by wayfinder. Docs: feed the map to `/to-spec`, then `to-tickets`, then `implement`; some users report skipping the two steps and that it works. The skill says nothing on PRs for the build; research branches are pushed with no PR. ^e18

Claimed failure modes (docs page; user reports or author assertion, none measured)

- "the most-reported failure": the agent writes production code inside the map. The override lives in Notes, which the agent writes; one user saw it write "this map carries execution" and later sessions built on a live server. "The skill has no hard stop for 'I meant the default.'" ^e19
- User report: 27 tickets charted, and "by the time I got to the thirteenth, the rest no longer made sense." Suggested: bounded destination (one epic) and aggressive prototyping. ^e20
- Parallel grilling sessions can ask each other's answered questions; one user saw an agent build three UI variations, pick one itself and close the ticket. ^e21
- Grilling verbosity causing decision fatigue is "the sharpest open complaint". ^e22
- On trackers without native blocking the agent infers the graph from text and needs correcting. Local markdown "is not recommended, because material stored in the repo tends to persist". ^e23

## Limits

No measurements. The user reports are not linked. The GitHub template still names the fog section "Fog" in its map bullet while the skill calls it "Not yet specified".
