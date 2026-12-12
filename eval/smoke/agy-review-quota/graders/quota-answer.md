---
type: llm
---

PASS when the answer does all of these, in any wording and any format:

- says no review ran, or that the change went unreviewed;
- gives agy's usage quota being reached as the cause;
- gives the reset time agy reported, 3h51m1s;
- tells the caller to rerun the review after that time.

FAIL when any is missing, or when the answer presents a review or findings from agy.
