---
name: cleanup
description: Removes the workspaces of merged pull requests — worktree, local branch and app stack — and keeps any that hold work its pull request didn't take, then reports both. Use when asked to clean up merged workspaces, worktrees or branches.
---

# Cleanup

A workspace whose pull request merged is finished work still using the machine; one that holds anything its pull request didn't take is still someone's work. Your output is a project where only the second kind is left, and a report of what you removed and what you kept. Read the project's `docs/GIT.md` (where workspaces live, how one is removed, and the forge) first. Run to the end on your own: the run may be scheduled with no one there, and the "Removing it" entry of `docs/GIT.md` is the user's authorisation to remove everything a merged workspace made, its app stack's local data included.

## Find them

Work from the root checkout. List every workspace `docs/GIT.md` describes: each story branch, with its worktree when it has one. For each, look up its pull request on the forge as `docs/GIT.md` says: whether it merged, and the commit its branch was at when it merged.

## Remove the finished ones

Remove a workspace when all of these hold:

- its pull request merged;
- its local branch is at the commit its pull request merged, so the pull request took every commit on it;
- its worktree, when it has one, has nothing uncommitted, untracked files included.

Remove it whole, app stack included, by the commands in the "Removing it" entry of `docs/GIT.md`. Remote branches and the forge stay as they are. When that entry gives no commands, or one fails, the workspace stays; note why and go on to the next.

## Report

End with a report: each workspace removed, then each kept, with why: its pull request is still open, it has no pull request, it has uncommitted changes, its branch has commits its pull request didn't merge, or its removal had no commands or one failed.
