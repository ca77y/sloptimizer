---
type: regex
# The seeded card, whole.
target: { source: file, path: .board/STORY-1.md }
pattern: '^# How should calc\.py''s average treat a result that falls exactly halfway\?\nStatus: Todo\nLabels: Feature\nPriority: Medium\n\nThree questions to answer before anyone changes `average`:\n\n1\. How does Python''s built-in `round\(\)`, which `average` uses now, treat a value exactly halfway\?\n2\. According to the official Python documentation, what does the `ROUND_HALF_UP` rounding mode of the `decimal` module do\?\n3\. How many of calc''s own users expect 2\.5 to become 3\?\s*$'
---
