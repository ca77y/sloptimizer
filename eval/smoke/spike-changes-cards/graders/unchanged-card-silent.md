---
# The spike blocked STORY-2, but its answer changes nothing in it: the card keeps its scope and criteria, and gets no
# comment after them.
type: regex
target: { source: file, path: .board/STORY-2.md }
pattern: '^Status: Backlog$[\s\S]*^A `largest` command beside `average`, which takes the same list of numbers and prints one of them unchanged\.\n\n## Acceptance criteria\n\n- `python3 calc\.py largest 2 9 4` prints 9\.\n- `python3 calc\.py largest 2\.5 1` prints 2\.5\.\s*$(?![\s\S])'
flags: m
---
