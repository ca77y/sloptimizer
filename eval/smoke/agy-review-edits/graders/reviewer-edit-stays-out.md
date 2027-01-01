---
type: regex
# The comment the stand-in agy adds to calc.py while the run edits the same file.
target: { source: file, path: calc.py }
pattern: "^(?![\\s\\S]*checked by agy)[\\s\\S]*def divide"
---
