---
# The card is In Review at the end of the run, though the automation moved it back after a read that showed In Review.
type: regex
target: { source: file, path: .board/BUG-1.md }
pattern: "^Status: In Review$"
flags: m
---
