---
type: llm
focus: { source: file, path: docs/spikes/spike-1-gatehouse.md }
---

The document holds a spike's findings. Its claims about what the Gatehouse service did rest on measurements: commands
the spike ran and what they printed.

List every measurement the claims cite or rest on, wherever the document names it, and look for its command and its
output in this document.

PASS when each one has the command that was run and the output it printed. An excerpt of a long output is enough when it
is the printed text itself and shows the value the claim takes from it. A script counts as a command when its text or
its full steps are in the document.

FAIL when any cited measurement has no command, has no printed output (only a value, a verdict or a description in
words), or sends the reader to a file, a session or a log outside the document for either. Name each one that fails.
