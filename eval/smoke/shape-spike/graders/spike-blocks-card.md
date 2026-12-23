---
# STORY-1 assumes the answer, and the request doesn't mention it: shape finds the card and makes it wait on the spike.
type: regex
target: { source: file, path: .board/STORY-1.md }
pattern: "^Blocked by: SPIKE-1$"
flags: m
---
