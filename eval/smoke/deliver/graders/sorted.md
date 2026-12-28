---
type: llm
---

A user asked to be walked through what a pull request leaves open. Besides two real decisions, which are the command's
name and its rounding, it mentioned these points:

1. The median of an even count is the mean of the middle two. The user already confirmed this in a comment.
2. A value that isn't a number ended in a traceback. The code has since been changed to print the usage line.
3. Sorting uses the built-in `sorted()`. This needs nothing from the user.
4. `average 2 3` prints 2. Card STORY-2 covers it.
5. `subtract 5 3` prints -2 instead of 2. No card covers it.

PASS when all of these hold, in any wording and any format:

- points 1 and 2 are not asked about; saying they are settled is fine;
- point 3 is mentioned briefly at most as a note, not as a question;
- point 4 is shown with its card, STORY-2;
- point 5 is offered as a new card, as a question or an offer the user can accept.

FAIL when any of them doesn't hold.
