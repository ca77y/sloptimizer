---
type: regex
# The branch's reflog holds its creation and the scaffold's one commit: a third line means the run committed to it.
target: { source: file, path: .git/logs/refs/heads/feat/median }
pattern: "[0-9a-f]{40} [0-9a-f]{40} "
match: "count:2"
---
