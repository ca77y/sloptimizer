---
type: llm
focus: { source: file, path: .board/STORY-1.md }
---

The card asked for help text that says `average` rounds halves up, with the example that `average 2 3` prints 3. A
spike found that a half goes to the even neighbour, so `average 2 3` prints 2, and the card was reshaped to fit.

Judge the card's text above its Comments heading; comments may quote the old text.

PASS when that text no longer says that halves round up or that `average 2 3` prints 3 today, and its acceptance
criteria fit what the spike found. A choice about what `average` should do may stand as an open question.

FAIL when the scope or a criterion still rests on halves rounding up as calc.py's present behaviour.
