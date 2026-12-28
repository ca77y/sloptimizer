---
title: Matt Pocock's to-spec skill and its docs page
type: raw
summary: What to-spec puts in a spec, where it goes, the human checks on it, and that nothing keeps it in sync.
tags: [agent-skills, planning]
source: https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/to-spec/SKILL.md
accessed: 2026-12-28
published: unknown
---

# to-spec

Source: <https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/to-spec/SKILL.md>, accessed 2026-12-28. Published: unknown. Applies to: commit `a4351dd7` (2026-12-27). Also read at the same commit: [docs/engineering/to-spec.md](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/docs/engineering/to-spec.md), the author's human-facing page.

## Summary

`/to-spec` (user-invoked) synthesises the current conversation into a spec, without an interview, and publishes it as one tracker issue. It was called `to-prd` before v1.1.

## Key evidence

Process

- "Do NOT interview the user; just synthesize what you already know." Steps: explore the repo, using the glossary vocabulary and respecting ADRs; sketch the test seams and check them with the user; write from the template and publish with the `ready-for-agent` label. ^e1
- Seams: prefer existing ones, take the highest possible; "the ideal number is one." ^e2

What goes in (template, section by section)

- Problem Statement: the user's problem, from the user's perspective. Solution: the same, for the solution. ^e3
- User Stories: "A LONG, numbered list", "As an <actor>, I want a <feature>, so that <benefit>", "extremely extensive". ^e4
- Implementation Decisions: decisions made, such as modules and their interfaces, developer clarifications, architecture, schema changes, API contracts, specific interactions. ^e5
- Testing Decisions: what makes a good test (external behaviour only), which modules are tested, prior art in the codebase. ^e6
- Out of Scope, and Further Notes. ^e7
- The template has no section for tasks, sequencing, risks, open questions, acceptance criteria or a progress log (observation from reading the template). ^e8

Detail

- "Do NOT include specific file paths or code snippets. They may end up being outdated very quickly." Exception: a decision-rich snippet from a prototype. ^e9

Where kept, and review

- The spec is a tracker issue (GitHub or GitLab), or `.scratch/<feature-slug>/spec.md` with the local tracker ([local template](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/setup-matt-pocock-skills/issue-tracker-local.md)). ^e10
- The only human check in the skill is the seam confirmation. The docs page advises the human to read the seams and out-of-scope sections; "there is no summary mode", and it says the spec is mostly for the agent. No review step for the finished spec, by human or agent, is in the skill. ^e11

When to use, and resuming

- Docs: use it only when the build spans several sessions; if it fits one context window, go straight to `implement`. ^e12
- Docs: "The spec exists because context windows end." It records settled decisions so a fresh session can continue; "If the spec states something you never said, that is a defect." ^e13

Staying true when work moves

- Docs: "Nothing keeps it in sync. In practice it is a snapshot of what you knew at that moment, and it goes out of date the first time implementation teaches you something." Treat it as disposable after shipping; put lasting learning in `GLOSSARY.md` and ADRs, not in an edited spec. ^e14
- Docs: the tickets are disposable and the spec is not; on a change of direction, delete the unfinished tickets and keep the spec. This is about the time before shipping; after it, the spec too is disposable (^e14 above). ^e15
- Blocked or wrong-plan behaviour with no human present: the skill and docs page are silent. Execution and PR: not covered by this skill. ^e16

Claimed failure modes (all reported or asserted on the docs page; none measured)

- Reported as "the most-reported problem": AFK agents polling `ready-for-agent` try to build the whole parent spec instead of the ticket slices. Workaround: exclude it in the agent's prompt or remove the label. ^e17
- Very large specs can be truncated when read back from a tracker; advice is to run `to-tickets` in the same window. ^e18
- The user-story-heavy template fits refactors and module-boundary work badly ("a known limitation"). ^e19
- It does not link the ADRs it follows and does not search for overlapping issues, so it can duplicate filed work. ^e20
- The claim that extra synthesis lets the model drift on single-session work is asserted. ^e21

## Limits

No measurements. Docs-page "reported" items cite no issue numbers for this skill. "Silent" statements are from these two files only.
