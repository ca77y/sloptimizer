---
title: Matt Pocock's implement and tdd skills
type: raw
summary: How one ticket is built (seams, tdd, checks, commit, review), what implement leaves undone, and reported problems.
tags: [agent-skills, context-management, code-review, testing]
source: https://www.aihero.dev/skills-implement
accessed: 2026-12-28
published: unknown
---

# implement and tdd

Source: <https://www.aihero.dev/skills-implement> (read as `.md`; page states updated 2026-08-24), accessed 2026-12-28. Published: unknown. Applies to: the repo files read at commit `a4351dd7` (2026-12-27): [implement/SKILL.md](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/implement/SKILL.md) and [tdd/SKILL.md](https://github.com/mattpocock/skills/blob/a4351dd7ce7ab86cc94a183efb05abaccbae2470/skills/engineering/tdd/SKILL.md). The page is older than the skill files.

## Summary

`/implement` builds one ticket (or a small spec) in one session with `tdd` at agreed seams, commits, and reviews.

## Key evidence

- SKILL.md: fetch the ticket and its spec, state the title (ask if ambiguous), call `tdd` before changing behaviour, typecheck and run single tests often, full suite once at the end, commit to the current branch, then `code-review` all the session's commits and commit fixes on top. ^e1
- The page says review comes before the commit and that findings are not acted on; the current SKILL.md commits first and commits fixes after review. The page is stale on this. ^e2
- tdd: "Test only at pre-agreed seams. Before writing any test, write down the seams under test and confirm them with the user." Red before green, one slice at a time; refactoring belongs to review. ^e3
- Page: the intended rhythm is clear context, implement one ticket, commit, clear; each run needs only its ticket and the spec. ^e4
- Page: it never reopens the plan and does not re-validate what it is handed, so "a badly-structured map or a horizontally-layered ticket gets built as written." ^e5
- It works on the current branch, creates none, opens no PR. ^e6
- Page: `implement` has no completion step; it does not close the ticket or tick acceptance criteria, so dependent tickets never visibly unblock. ^e7
- Blocked or wrong-plan behaviour: neither SKILL.md says anything, beyond asking on an ambiguous reference. ^e8
- Page: if seams are agreed neither in the spec nor at the start, the run "becomes 'just write the code' and nothing warns you" (asserted). ^e9
- Reported: several sessions in one checkout interfered (an amend landing on another session's commit, a stash lost, commits on the wrong branch) in one afternoon; `refs/stash` is shared across worktrees. ^e10
- A non-trivial ticket exceeding 100k tokens is "normal"; split rather than raise effort (asserted). ^e11

## Limits

No measurements.
