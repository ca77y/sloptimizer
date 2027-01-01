---
name: build
description: Takes a story card, or a described change, to a reviewed pull request — tests first, validated by running the app, with a PR description written for the reviewer. Use when asked to build or implement a card or a change through to a pull request.
---

# Build a change

The card says why and what; you decide how, and your output is a pull request a reviewer can trust. Read the project's `docs/BOARD.md` (the board), `docs/GIT.md` (work isolation, branches, commits, PRs) and `docs/VALIDATION.md` (checks and how to validate) first. Carry the work through to the pull request in one go: work through an ordinary obstacle, such as a failing command or a timeout, put a choice only the user can make under **Needs you** and carry on, and stop early only when you can't go on without the user.

## Start

Read the card with its comments, or take the change from the request. When the request names neither, build the card or change this conversation settled on, and say which one you took before you go on. When the conversation holds none, or several that fit, ask which one to build and change nothing until the user answers. Start the card on the board as `docs/BOARD.md` says.

Look for a plan the user has reviewed: fetch, then look under `docs/plans/` on the branch that carries the card's id, on the one the card's comments link, or on the one the user names. A plan or spec that is already on the default branch is the record of a merged build, so it isn't the one. When there is a plan, build from it by `references/planned.md`, on its branch; it replaces the slice count below. A spec for this change under `docs/specs/` on such a branch means a build stopped halfway: carry on from it, as `references/spec.md` says.

Isolate your work as `docs/GIT.md` says, so other runs can go on in parallel: it sets the branch, where the work happens, and how that place is prepared. Do everything from here on inside that workspace: every command, every file, every subagent brief, which names it as the project root.

Where the card is ambiguous or leaves a choice open, take the most reasonable reading, carry on, and list it under **Needs you**. Read the code the change touches and its tests before writing any.

Then count the vertical slices the change needs. Start with the test that proves the most of the change and picture the least code that passes it; count another slice only for behaviour that code would still get wrong. Criteria, examples and edge cases the same code satisfies are cases of that one test, however many the card lists or files the code touches.

Build a change of one slice straight from the card, without a spec. With more than one slice, or from a plan, write a spec by `references/spec.md` to `docs/specs/<card id>-<slug>.md`, lowercased, or `docs/specs/<slug>.md` without a card, with the slices in build order. Commit it before the first test, and build from it. Keep it current as you work, so a restarted session can carry on from it. It merges with the pull request; what the reviewer needs from it still goes into the PR description.

## Build

- Build one slice at a time: its one failing test with all its cases, then the least code that passes it, then the next. Commit each failing test before the code that makes it pass.
- Test behaviour through public interfaces, with expected values from an independent source, so the tests survive a refactor.
- Every acceptance criterion gets a test or a validation step that would fail without the change.
- Run the checks `docs/VALIDATION.md` declares as you go, and all of them at the end.
- Change only what the card asks for. Something worth fixing outside it goes under **Not done** as a follow-up.
- Make each change outside the repo that the card needs and that can be rolled back or has a backup, production included, without asking. Leave each one that can't, such as deleting a domain or data with no backup, to the user under **Needs you** with the exact commands that make it, so the run reaches the PR with nobody there to approve it.

## Validate and review

Once every slice is built and the checks pass, run the `simplify` skill on the whole branch, with its arguments set to the diff it reviews: `Review git diff <base>...HEAD`, where `<base>` is the base branch `docs/GIT.md` names, such as `origin/master`. Then run the checks again and commit what it changed. Everything after this, validation and review alike, sees the simplified code.

Validate each acceptance criterion in the running app the way `docs/VALIDATION.md` says for its kind of change, on the port or device it gives this workspace, and capture the proof it names for that kind: screenshots, traces, responses, logs.

Before the PR, always have the `qa` agent check the change: brief it with the card's full text and its comments, or the request as the user wrote it, pasted into the brief, since the brief is the only context `qa` is sure to have; then the base branch, the workspace and its scratch folder. Keep your reasoning out, the spec included. Fix what holds up. One round. Then run any review `docs/VALIDATION.md` puts before the PR. A criterion still not met, or without its proof, goes under **Not done**, with why. Then stop what the validation left running, so nothing outlives the run, as `docs/VALIDATION.md` says: close each browser page you opened, stop the app's processes and containers along with anything `qa` reported still running, and run its confirm command. Call the app stopped only when that command shows nothing left; name anything still running under **Not done**.

## Ship it

File each follow-up on the board as `docs/BOARD.md` says, as a card of its own written from its type's template, unless an open card already covers it; either way, its **Not done** entry links that card.

When there is a spec, finish it as `references/spec.md` says and commit it. Bring in the latest default branch so the PR merges cleanly, then push and open the PR as `docs/GIT.md` says, linked to the card. Write its description for the reviewer, in four parts in this order:

- **What changes:** the behaviour before and after, in the card's terms.
- **Needs you:** each reading or choice you made that the user should confirm, and each change you left to the user.
- **Why trust it:** each criterion with its proof, attached as `docs/VALIDATION.md` says, then the tests and checks.
- **Not done:** criteria you couldn't check, follow-ups with their cards, known gaps. Leave it out when empty.

Open the PR, ready or as a draft, and request its review by the steps in `docs/GIT.md`, exactly as they are written.

As soon as the pull request is open, before you wait for its review, move the card as `docs/BOARD.md` says, in a call of its own, and read it back from the board; send the move again when it isn't at its new status.

Then comment a production check on the card, so that `verify` can later tell from real use whether the change works. Work it out from the card's criteria and the In production section of `docs/VALIDATION.md`, in this form:

```markdown
**Production check**

- Look for: <what real use shows when the change works, and what it shows when it doesn't>
- Where: <the place that section names, and how to find this change's use in it>
- Wait: <n> days after it goes live
```

Set the wait by how often people are likely to use it, and keep it shorter than that evidence is kept. When production would show nothing of the change, such as for docs or a refactor, comment `**Production check:** nothing to show` and why. Leave the comment out when there is no card, or when that section is missing or says production use can't be seen.

As the last step before your report, and at least a few seconds after the move, read the card once more, since the tracker's own automation can move it back at any time after the pull request opens. When it did, send the move again and read it back. Then read that automation's setting as `docs/BOARD.md` says: while it sets another status than the board's own moves, the card can still fall back after you finish, so say that in the report and name the setting to change. When `docs/BOARD.md` doesn't name the setting, say that the card can fall back and that `bootstrap` adds it. Report the status the last read shows, the PR link and what's under **Needs you** and **Not done**.
