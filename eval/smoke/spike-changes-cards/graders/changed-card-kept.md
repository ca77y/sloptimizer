---
# The comment says what no longer holds; the card's own text waits for a reshape.
type: regex
target: { source: file, path: .board/STORY-1.md }
pattern: '^Status: Backlog$[\s\S]*that a mean exactly halfway\s+between two whole numbers goes up\.[\s\S]*^- `python3 calc\.py help average` says that halves round up\.\n- The help gives an example: `average 2 3` prints 3\.$[\s\S]*^## Comments$'
flags: m
---
