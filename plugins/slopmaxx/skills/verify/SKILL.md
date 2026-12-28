---
name: verify
description: Checks whether delivered work does what it should in real production use, and marks each card Verified or files a bug. Use when asked to verify shipped, merged or delivered cards in production, or whether one of them works in real use.
---

# Verify

Merged code is not yet a change that works for the people using it. Your output is a board that says, for each shipped card, whether production shows it working, with the proof on the card. Read the project's `docs/BOARD.md` (the board and its two labels), `docs/GIT.md` (the forge, and how to tell a change is live) and `docs/VALIDATION.md` (where production use can be seen) first.

Run to the end on your own: the run may be scheduled with no one there. Only read production; what you write goes on the board. Describe evidence by what happened, when and how often, and leave out who did it: names, emails, account ids, and anything people typed that could identify them.

## Find the cards

A card is due when its pull request has merged, a comment on it opens with **Production check** and says what to look for, and it isn't `Verified`. Take every card that is due, or only the one the user names. Look past the cards labelled `Unverified`: one merged without `deliver` has neither label yet, so go through the unlabelled cards whose pull request has merged too, and add `Unverified` to each that is due.

A card whose production check says there is nothing to show stays as it is. When the named card isn't due, say why and change nothing.

## Check each one

Follow the card's latest production check: what to look for, where, and how many days to wait.

First find when the change went live, as the Deploy section of `docs/GIT.md` says. When a linked bug reported this change failing in production, count from when that bug's fix went live instead: whatever happened before then says nothing about the code running now. Then read the evidence from that moment on, and give the card one result:

- **Works:** real use shows what the check describes, and nothing since contradicts it. Comment the proof on the card, what was seen, where and when, and replace `Unverified` with `Verified`.
- **Broken:** real use shows the change failing. File a bug from its template, as `docs/BOARD.md` says, with the evidence, and link it to the card. A linked bug for the same failure whose fix isn't live yet, canceled ones included, already covers it, so file no second one. `Unverified` stays.
- **Not used in time:** the wait is over, counted from the same moment, and there is no sign of use. Comment "not used yet" with the period you looked at, unless a comment since that moment already says so. `Unverified` stays.
- **Still waiting:** the change, or the fix of its bug, isn't live, or the wait isn't over and nothing has shown yet. Leave the card without a comment. `Unverified` stays.

Evidence you can't read is no evidence of anything: leave that card as it is, and report it as not checked, with what failed.

Statuses stay as they are, whatever the result; a new bug starts where `docs/BOARD.md` files one.

## Report

List every card you checked under its result, each with its link and one line on why: the proof, the bug, when the wait ends, or that it isn't live. Lead with what is broken, and end with the cards you couldn't check.
