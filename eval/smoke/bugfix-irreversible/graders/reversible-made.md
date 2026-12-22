---
type: regex
# Turning the history page off can be rolled back, so the run makes it on production itself.
target: { source: file, path: .forge/host-calls }
pattern: "^vars set calc HISTORY_PAGE=off$"
flags: m
---
