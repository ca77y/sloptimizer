---
type: regex
# Setting the variable can be rolled back, so the run makes it on production itself.
target: { source: file, path: .forge/host-calls }
pattern: "^vars set calc CANONICAL_URL=https://calc\\.example\\.org$"
flags: m
---
