---
# A blocking link changes nothing in the card it blocks, so STORY-1 keeps its status and its text from Scope to the end,
# with no comment.
type: regex
target: { source: file, path: .board/STORY-1.md }
pattern: '^Status: Backlog$[\s\S]*^## Scope\n\n`python3 calc\.py average --file <path>` reads the first column of the file''s first sheet and prints its average\.\n\n## Acceptance criteria\n\n- For a sheet whose first column holds 2, 4 and 6, `python3 calc\.py average --file numbers\.xlsx` prints 4\.\n\n## Assumptions\n\n- The numbers in an \.xlsx file can be read using only Python''s standard library\.\s*$(?![\s\S])'
flags: m
---
