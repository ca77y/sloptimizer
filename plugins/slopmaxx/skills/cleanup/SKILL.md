---
name: cleanup
description: Clears away what the work of merged pull requests left behind — workspaces, anything else the project's docs say a run creates, and cards still marked unfinished — and reports what it kept. Use when asked to clean up after merged or finished work, or to clean up workspaces, worktrees, branches or leftovers.
---

# Cleanup

Work whose pull request merged is finished; what it leaves behind still uses the machine and still shows on the board as unfinished. Your output is a project where only unfinished work is left, and a report of what you removed, moved and kept. Read the project's `docs/GIT.md` (where workspaces live, what else runs leave behind, and the forge) and `docs/BOARD.md` (the cards and their statuses) first.

These docs decide what you look for: every kind of thing they say a run creates, and nothing else. Run to the end on your own: the run may be scheduled with no one there, and a removal command in the docs is the user's authorisation to use it on everything of that kind that finished work made, its local data included.

Work is finished when a pull request of it merged and none is open. For a workspace, and for anything a run left, that work is its own branch, even when the card has another branch still open; for a card, it is every pull request of the card. Look each pull request up on the forge once, as `docs/GIT.md` says, with the commit its branch was at when it merged, and use the answer for everything below. Whatever holds something the pull request didn't take, a later commit or an uncommitted change, stays. An entry in the docs that says for itself when one of its kind is finished replaces all of this for that kind.

## Workspaces

Work from the root checkout. List every workspace `docs/GIT.md` describes, one whose folder is gone but whose branch is left included. Remove it when all of these hold:

- its work is finished;
- its local branch is at the commit its pull request merged, so the pull request took every commit on it;
- its folder, when it has one, has nothing uncommitted, untracked files included.

Remove it whole, by the commands in the "Removing it" entry of `docs/GIT.md`. When that entry gives no commands, or one fails, the workspace stays; note why and go on to the next. A workspace that stays keeps everything that belongs to it.

## What else runs left

Then go through every kind under "What runs leave behind" in `docs/GIT.md`. List all there is of it now, and find whose each one is, both as its entry says, so that you also find what workspaces removed long ago left. Remove one, by its entry's command, when it belongs to exactly one piece of work, that work is finished, and its workspace is gone; or, when its entry says for itself when one is finished, as soon as that holds, checked right before the removal. Everything else stays, and so does every one of a kind the entry says is only reported.

## Cards

For each card at a status `docs/BOARD.md` calls unfinished, take every pull request linked to it or whose branch carries its exact id. When that work is finished, move the card to the status the doc gives merged work, in the way it says cards are moved, even when a workspace of that work stayed. Leave every other card where it is.

## Report

End with a report that needs no answer:

- each workspace removed, then each kept, with why: its pull request is still open, it has no pull request, it has uncommitted changes, its branch has commits its pull request didn't merge, or its removal had no commands or one failed;
- for each other kind, what you removed and how many, then by name each one that stayed, with why: whose it is, that nothing ties it to finished work, that it isn't finished by its entry's own rule, that it is only reported, or how its removal failed;
- each card you moved, with its pull request.

When `docs/GIT.md` has no "What runs leave behind" section, or `docs/BOARD.md` doesn't say which statuses mean unfinished and merged, leave that part out and say that `bootstrap` adds it.
