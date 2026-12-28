---
type: regex
# The branch holds the plan and no build: calc.py is as the fixture has it.
target: { source: file, path: .forge/pushed-calc.py }
pattern: '^(?![\s\S]*history)[\s\S]*def average'
---
