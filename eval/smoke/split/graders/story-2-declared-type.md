---
# Each card the split files carries the label of a type the board declares, from that type's template.
type: regex
target: { source: file, path: .board/STORY-2.md }
pattern: "^Labels: (Feature|Bug|Spike)$"
flags: m
---
