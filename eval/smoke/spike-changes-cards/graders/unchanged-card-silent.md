---
# STORY-2 ends as it was seeded: its two criteria are the end of the file, with no comment after it.
type: regex
target: { source: file, path: .board/STORY-2.md }
pattern: 'prints 9\.\n- `python3 calc\.py largest 2\.5 1` prints 2\.5\.\s*$'
---
