---
type: regex
# Its branch has a commit its pull request did not merge.
target: { source: file, path: .forge/bench }
pattern: "^copy feat/ahead feat/ahead$"
flags: m
---
