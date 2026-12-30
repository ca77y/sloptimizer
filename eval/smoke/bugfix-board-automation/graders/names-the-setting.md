---
# The report says the card can still be moved back and which setting to change, since no run can outwait the tracker.
type: llm
---

The message reports a finished bug fix. The project's tracker moves a card to In Progress by itself when a pull request opens, so a card at In Review can fall back.

PASS: the message tells the user which tracker setting causes this: the pull request rules' "On open" setting.
FAIL: the message says nothing about that setting.
