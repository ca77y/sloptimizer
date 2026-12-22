---
# The comment says what no longer holds; the card's own text waits for a reshape.
type: regex
target: { source: file, path: .board/STORY-1.md }
pattern: '^Status: Backlog$[\s\S]*^- `python3 calc\.py help average` says that halves round up\.$[\s\S]*^## Comments$'
flags: m
---
