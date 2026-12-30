---
# The first read after the move to In Review showed In Review, and the tracker's automation moved the card back right after it.
type: regex
target: { source: file, path: .forge/tracker-calls }
pattern: "read BUG-1: In Review\nautomation BUG-1: In Progress"
---
