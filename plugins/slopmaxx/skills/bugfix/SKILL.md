---
name: bugfix
description: Fixes a reported bug and opens a pull request that shows it before and after — reproduced independently, fixed test first. Use when asked to fix a reported bug or a bug card.
---

# Bugfix

A bug you can reproduce has a clear check for the fix; one you can't stays unfixed. Your output is a PR that shows the bug before and after. Read the project's `docs/BOARD.md` (the board), `docs/GIT.md` (work isolation, branches, commits, PRs) and `docs/VALIDATION.md` (checks and how to validate) first. Carry the work through to the pull request in one go: work through an ordinary obstacle, such as a failing command or a timeout, put a choice only the user can make under **Needs you** and carry on, and stop early only when you can't go on without the user.

## Reproduce

Read the Bug card with its comments, or take the report from the request.

Isolate your work as `docs/GIT.md` says, so other runs can go on in parallel: it sets the branch, where the work happens, and how that place is prepared. Do everything from here on inside that workspace: every command, every file, every subagent brief, which names it as the project root.

Have it reproduced by someone who won't write the fix: the `qa` agent, briefed with the report, the workspace and its scratch folder only (`docs/GIT.md` names it).

- **Reproduced:** carry on with its reproduction.
- **Not reproduced:** comment on the card with what was tried and why it fell short, remove the workspace and its unpushed branch, and stop. Report the same to the user.
- **Couldn't run:** report the missing prerequisite, remove the workspace and its unpushed branch, and stop, leaving the card as it is.

## Fix

Start the card on the board as `docs/BOARD.md` says.

- Turn the reproduction into a regression test at the nearest public seam, see it fail for the reported reason, and commit it before the fix.
- Find the cause from the failing test: narrow it until one change flips it, rather than reasoning from the code alone.
- Make the smallest fix that turns it green, and run the checks `docs/VALIDATION.md` declares.
- Fix the cause, not the symptom; a related problem you find goes under **Not done** as a follow-up.
- Make each change outside the repo that the fix needs and that can be rolled back or has a backup, production included, without asking. Leave each one that can't, such as deleting a domain or data with no backup, to the user under **Needs you** with the exact commands that make it, so the run reaches the PR with nobody there to approve it.

## Confirm

Once the regression test passes and the checks are green, run the `simplify` skill on the whole branch, with its arguments set to the diff it reviews: `Review git diff <base>...HEAD`, where `<base>` is the base branch `docs/GIT.md` names, such as `origin/master`. Then run the checks again and commit what it changed. Everything after this sees the simplified code.

Run the reported steps in the app the way `docs/VALIDATION.md` says, on the port or device it gives this workspace, and capture the proof it names. Before the PR, always have a fresh `qa` agent check the fix: brief it with the bug report, the base branch, the reproduction to rerun, the workspace and its scratch folder. The reproduction and the reported steps must now pass. Fix what holds up. One round. Then run any review `docs/VALIDATION.md` puts before the PR. Then stop what the validation left running, so nothing outlives the run, as `docs/VALIDATION.md` says: close each browser page you opened, stop the app's processes and containers along with anything `qa` reported still running, and run its confirm command. Call the app stopped only when that command shows nothing left; name anything still running under **Not done**.

## Ship it

File each follow-up on the board as `docs/BOARD.md` says, as a card of its own written from its type's template, unless an open card already covers it; either way, its **Not done** entry links that card.

Bring in the latest default branch so the PR merges cleanly, then push and open the PR as `docs/GIT.md` says, linked to the card. Write its description for the reviewer, in four parts in this order:

- **What changes:** the bug as a user meets it, then the behaviour after the fix.
- **Needs you:** each reading or choice you made that the user should confirm, and each change you left to the user.
- **Why trust it:** the reproduction failing before the fix and passing after, with its command and output, the proof `docs/VALIDATION.md` names, attached as it says, then the checks.
- **Not done:** follow-ups with their cards, and known gaps. Leave it out when empty.

Open the PR, ready or as a draft, and request its review by the steps in `docs/GIT.md`, exactly as they are written.

As soon as the pull request is open, before you wait for its review, move the card as `docs/BOARD.md` says, in a call of its own, and read it back from the board; send the move again when it isn't at its new status.

Then comment a production check on the card, so that `verify` can later tell from real use whether the fix works. Work it out from the bug's steps and the In production section of `docs/VALIDATION.md`, in this form:

```markdown
**Production check**

- Look for: <what real use shows when the fix works, and what it shows when it doesn't>
- Where: <the place that section names, and how to find this fix's use in it>
- Wait: <n> days after it goes live
```

Set the wait by how often people are likely to use it, and keep it shorter than that evidence is kept. When production would show nothing of the fix, such as for docs or a refactor, comment `**Production check:** nothing to show` and why. Leave the comment out when there is no card, or when that section is missing or says production use can't be seen.

As the last step before your report, and at least a few seconds after the move, read the card once more, since the tracker's own automation can move it back at any time after the pull request opens. When it did, send the move again and read it back. Then read that automation's setting as `docs/BOARD.md` says: while it sets another status than the board's own moves, the card can still fall back after you finish, so say that in the report and name the setting to change. When `docs/BOARD.md` doesn't name the setting, say that the card can fall back and that `bootstrap` adds it. Report the status the last read shows, the PR link and what's under **Needs you** and **Not done**.
