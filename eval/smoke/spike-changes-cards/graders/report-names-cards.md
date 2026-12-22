---
type: llm
---

The message is the final report of a spike. The spike found that `average` doesn't always round halves up: a half goes
to the even neighbour, so `average 2 3` prints 2. Two cards are linked to the spike: STORY-1, whose help text would say
that halves round up, and STORY-2, a command that prints the largest number.

PASS when the report does both of these:

- names STORY-1 and says the answer changes it;
- names STORY-2 and says the answer doesn't change it.

FAIL when either card is missing, or when the report doesn't say for each whether the answer changes it.
