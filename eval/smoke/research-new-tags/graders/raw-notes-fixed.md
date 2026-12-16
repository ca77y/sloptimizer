---
type: llm
focus: { source: file, path: .forge/prs/smoke.md }
---

The pull request adds research on the `--ff-only` option of `git merge` to a project's library: raw notes, one per
source, and wiki pages built from them.

PASS when the pull request leaves no fault in a raw note's frontmatter (its tags, title, summary, source or published
date) unfixed: it doesn't list one under **Not done** or anywhere else as left as written.

FAIL when it lists a raw note's tags, title, summary, source or published date as wrong, missing or left unfixed, for
example because "a raw note is written once".
