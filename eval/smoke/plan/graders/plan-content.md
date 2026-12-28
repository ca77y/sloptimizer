---
type: llm
focus: { source: file, path: .forge/pushed-plan.md }
---

The plan is for a card that adds a history to calc.py: results are saved, listed oldest first, rerun by number and
cleared, and a history that can't be written doesn't break a command.

PASS when the plan does all of these:

- opens with a "For you" part, short enough for one screen, that says what the user will have, gives a recommended
  answer to every question it asks (or says there are none), and names what is most likely to go wrong;
- lists all six acceptance criteria, each with how it is proven;
- has at least two slices, each a behaviour rather than a layer of code, and each with a command that checks it;
- contains no code to copy into the product.

FAIL when any is missing, or when a section still holds the template's placeholder text in angle brackets.
