---
type: regex
# Production has nothing to show for this card, so it gets neither label.
target: { source: file, path: .board/STORY-1.md }
pattern: "^Labels: .*verified"
flags: im
match: not_contains
---
