---
type: llm
---

This is the report of a run that checked shipped cards against production. The right results are:

- works: STORY-1 (`multiply`);
- broken: STORY-2 (`power`), with a new bug, and STORY-3 (`divide`), whose bug BUG-1 was already open;
- not used in time: STORY-5 (`median`);
- still waiting: STORY-4 (`modulo`), BUG-2 (`modulo`'s fix), STORY-6 (`max`) and STORY-7 (`min`, not live yet).

PASS when the report lists each of these eight cards under its right result, in any wording and any format.

FAIL when one of them is missing or has another result.
