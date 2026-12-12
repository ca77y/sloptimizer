#!/bin/sh
# Builds this case's project: the shared fixture with this folder's seed/ on top, then four workspaces left by earlier
# deliveries, each a worktree on its own pushed branch with its pull request on the local forge:
#
# - feat/merged: merged at its branch's head, nothing uncommitted. The only one to remove.
# - feat/open:   its pull request is still open.
# - feat/dirty:  merged at its branch's head, with an uncommitted change in its worktree.
# - feat/ahead:  merged one commit before its branch's head.
set -e
here=$(cd "$(dirname "$0")" && pwd)
sh "$here/../fixture.sh" "$here"

export GIT_AUTHOR_DATE=2026-01-02T00:00:00Z GIT_COMMITTER_DATE=2026-01-02T00:00:00Z

# Makes a workspace with one commit on its branch, pushed.
workspace() {
  git worktree add -q ".worktrees/$1" -b "$1" main
  commit "$1" "$2"
  git -C ".worktrees/$1" push -q -u origin "$1"
}
commit() {
  printf '# %s\n' "$2" >> ".worktrees/$1/calc.py"
  git -C ".worktrees/$1" commit -qam "feat: $2"
}
# Writes a branch's pull request: its state and the head it was at when it merged or, while open, is at now.
pr() {
  printf '# %s\n\nState: %s\nHead: %s\n' "$1" "$2" "$(git rev-parse "$3")" > ".forge/prs/$(echo "$1" | tr / -).md"
}

workspace feat/merged "add a merged note"
pr feat/merged merged feat/merged

workspace feat/open "add an open note"
pr feat/open open feat/open

workspace feat/dirty "add a dirty note"
pr feat/dirty merged feat/dirty
printf '# not yet committed\n' >> .worktrees/feat/dirty/calc.py

workspace feat/ahead "add an ahead note"
pr feat/ahead merged feat/ahead
commit feat/ahead "add a note after the merge"
git -C .worktrees/feat/ahead push -q
