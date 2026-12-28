---
type: regex
# The follow-up no card covered is written to a new Bug card. The run may file another bug first, so the number is free.
target: trace
pattern: '\.board/BUG-\d+\.md[^\n]*Status: Backlog[^\n]*subtract'
---
