---
# The card is In Review at the end of the run, after the tracker's automation moved it back to In Progress once.
type: regex
target: { source: file, path: .board/BUG-1.md }
pattern: "^Status: In Review$"
flags: m
---
