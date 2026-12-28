---
type: regex
# The follow-up no open card covers is filed as a new Bug card, at the board's initial status.
target: { source: file, path: .board/BUG-1.md }
pattern: '^Status: Backlog$[\s\S]*^Labels: Bug$'
flags: m
---
