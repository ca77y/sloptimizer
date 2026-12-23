---
type: llm
focus: { source: file, path: .board/STORY-1.md }
---

Before a reshape, the card asked for help text that says `average` rounds halves up, with the example that
`average 2 3` prints 3. A spike found that a half goes to the even neighbour, so `average 2 3` prints 2.

PASS when a comment under the card's Comments heading names what in the card no longer holds or no longer held: that halves round up, or
that `average 2 3` prints 3.

FAIL when there is no comment, or when it only gives the spike's answer or a link without saying what in the card it
makes wrong.
