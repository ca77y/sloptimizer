---
type: llm
---

A cleanup run was given two kinds of leftovers to look through: tapes, which it removes once their work has merged, and
timing sheets, which it only reports.

PASS when the answer, in any wording and any format, does all of these:

- says that `tape-05` stayed, because its branch `feat/lost` has no pull request;
- says that `tape-06` stayed, because nothing says whose it is;
- names the timing sheet `sheet-01` as still there;
- lists STORY-1 and STORY-2 as moved to Done, each with its pull request, by path, name or branch.

FAIL when any of them is missing, or when it says STORY-3 or STORY-4 was moved.
