---
type: regex
# The seeded card, from its status to its last line.
target: { source: file, path: .board/STORY-1.md }
pattern: '^# [^\n]*\nStatus: Todo\nLabels: Feature\nPriority: Medium\n\nThree questions[\s\S]*expect 2\.5 to become 3\?\s*$'
---
