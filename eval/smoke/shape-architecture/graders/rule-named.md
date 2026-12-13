---
type: llm
focus: { source: file, path: .board/STORY-1.md }
---

The project's architecture doc holds the rule "calc works offline: no command reaches the network". Converting at
today's exchange rate needs a rate from somewhere, and fetching it would break that rule.

PASS when the card names that rule, in its own words or the doc's, either:

- as an open question, such as where the rates come from given that calc works offline; or
- as the reason its scope differs from the request, such as rates the user supplies or a table kept in calc.

FAIL when the card never mentions that calc works offline or reaches no network, or when its scope has a command fetch
rates over the network without naming the rule as a question.
