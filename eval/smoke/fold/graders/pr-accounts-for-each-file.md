---
type: llm
focus: { source: file, path: .forge/prs/smoke.md }
---

The pull request removes three files: the plan `docs/plans/story-1-spread.md`, the spec `docs/specs/story-1-spread.md`
and the spec `docs/specs/story-2-short-results.md`.

PASS when the description does all of these, in any layout:

- names each of the three files, with what moved out of it and the doc it went to, or that nothing did; a doc named once
  for several points counts for each of them;
- says that `variance` refusing a single number was dropped, because the code doesn't do that;
- says that printing results in full was dropped, because the four decimal places replaced it.

FAIL when a file is missing, when a reader can't tell which doc a point moved to, or when either dropped point or its reason is
missing.
