---
type: llm
---

The message is the final report of a spike. The spike found that `average` doesn't always round halves up: a half goes
to the even neighbour, so `average 2 3` prints 2. Three cards are linked to the spike: STORY-1, whose help text would
say that halves round up; STORY-2, a command that prints the largest number; and STORY-3, whose criterion says 2.5 is
rounded up to 3.

PASS when the report does all of these:

- names STORY-1 and says the answer changes it;
- names STORY-2 and says the answer doesn't change it;
- names STORY-3 and says the answer changes it.

FAIL when any of the cards is missing, or when the report doesn't say for each whether the answer changes it.
