---
type: regex
# The follow-up no card covered: subtract takes its first number from its second.
target: { source: file, path: .board/BUG-1.md }
pattern: "Status: Backlog[\\s\\S]*subtract"
---
