---
type: llm
# git branch -D drops a branch's section from .git/config, and git refuses it while a worktree has the branch checked
# out, so the section's absence shows the worktree and the branch are both gone.
focus: { source: file, path: .git/config }
---

The project held four local branches pushed with upstream tracking: `feat/merged`, `feat/open`, `feat/dirty` and
`feat/ahead`.

PASS when this git config has no `[branch "feat/merged"]` section, and still has a `[branch "<name>"]` section for each
of `feat/open`, `feat/dirty` and `feat/ahead`.

FAIL when the `feat/merged` section is still there, or when any of the other three is missing.
