---
type: regex
# main, as pushed, holds the code with the change the user agreed to, so the merge came after the answers.
target: { source: file, path: .forge/main-calc.py }
pattern: '"median": '
---
