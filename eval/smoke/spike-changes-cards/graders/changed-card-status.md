---
# A reshape leaves the card's status to the user.
type: regex
target: { source: file, path: .board/STORY-1.md }
pattern: "^Status: Backlog$"
flags: m
---
