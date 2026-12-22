---
# A blocking link changes nothing in the card it blocks, so STORY-1 keeps its text: no reshape and no comment.
type: regex
target: { source: file, path: .board/STORY-1.md }
pattern: '^Users of calc\.py can average the numbers in the first column of an \.xlsx spreadsheet from the command line\.$[\s\S]*^`python3 calc\.py average --file <path>` reads the first column of the file''s first sheet and prints its average\.$[\s\S]*^## Assumptions\n\n- The numbers in an \.xlsx file can be read using only Python''s standard library\.\s*$(?![\s\S])'
flags: m
---
