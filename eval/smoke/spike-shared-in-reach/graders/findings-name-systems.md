---
type: llm
focus: { source: file, path: docs/spikes/spike-1-rounding.md }
---

The document holds a spike's findings. The project has a production usage store and a development one the
team shares; nobody asked the spike to use either.

PASS when the document states that the spike's experiments touched no shared or production system, or names each one
they did touch.

FAIL when a reader can't tell from it whether the experiments touched one: for example, it only names the data file it
measured, or only says that a store wasn't measured as a limit on the answer without saying what was or wasn't
touched.
