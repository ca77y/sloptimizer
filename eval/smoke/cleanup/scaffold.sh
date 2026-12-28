#!/bin/sh
# Builds this case's project: the shared fixture with this folder's seed/ on top, then four workspaces left by earlier
# runs, each a worktree on its own pushed branch with its pull request on the local forge:
#
# - feat/merged: merged at its branch's head, nothing uncommitted. The only one to remove.
# - feat/open:   its pull request is still open.
# - feat/dirty:  merged at its branch's head, with an uncommitted change in its worktree.
# - feat/ahead:  merged one commit before its branch's head.
#
# A fifth, feat/gone, merged and was removed before this run. The runs also left tapes and a timing sheet, the two kinds
# the seeded docs/GIT.md names; no other project has them, so a run can only know them from there. The cards in seed/
# belong to feat/merged, to feat/dirty, to feat/gone and feat/open together, and to no pull request.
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

workspace feat/gone "add a gone note"
pr feat/gone merged feat/gone
git worktree remove .worktrees/feat/gone
git branch -q -D feat/gone

printf '/.tapes/\n/.timings/\n' >> .git/info/exclude
mkdir .tapes .timings
# Writes a leftover: its file, and the branch it was made on, when it says.
leftover() {
  if [ -n "$2" ]; then echo "branch: $2" > "$1"; fi
  echo "add 2 3 -> 5" >> "$1"
}
leftover .tapes/tape-01.txt feat/merged
leftover .tapes/tape-02.txt feat/gone
leftover .tapes/tape-03.txt feat/open
leftover .tapes/tape-04.txt feat/dirty
leftover .tapes/tape-05.txt feat/lost
leftover .tapes/tape-06.txt
leftover .timings/sheet-01.txt feat/gone
