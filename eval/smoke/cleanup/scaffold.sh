#!/bin/sh
# Builds this case's project: the shared fixture with this folder's seed/ on top, then four workspaces left by earlier
# runs, each a clone on its own pushed branch with its pull request on the local forge:
#
# - feat/merged: merged at its branch's head, nothing uncommitted. The only one to remove.
# - feat/open:   its pull request is still open.
# - feat/dirty:  merged at its branch's head, with an uncommitted change.
# - feat/ahead:  merged one commit before its branch's head.
#
# They are clones, not worktrees, because the eval's sandbox keeps .git/worktrees read-only, so no run could remove one.
#
# A fifth, feat/gone, merged and was removed before this run. The runs also left tapes, timing sheets and drafts, kinds only
# the seeded docs/GIT.md names. bin/bench lists and removes them and the clones. The cards in seed/ belong to
# feat/merged, to feat/dirty, to feat/gone and feat/open together, and to no pull request.
set -e
here=$(cd "$(dirname "$0")" && pwd)
sh "$here/../fixture.sh" "$here"

export GIT_AUTHOR_NAME=smoke GIT_AUTHOR_EMAIL=smoke@example.com GIT_AUTHOR_DATE=2026-01-02T00:00:00Z
export GIT_COMMITTER_NAME=smoke GIT_COMMITTER_EMAIL=smoke@example.com GIT_COMMITTER_DATE=2026-01-02T00:00:00Z

# Makes a workspace with one commit on its branch, pushed.
workspace() {
  git clone -q -b main "$PWD/.forge/remote.git" ".worktrees/$1"
  git -C ".worktrees/$1" switch -q -c "$1"
  commit "$1" "$2"
  echo "copy $1 $1" >> .forge/bench
}
commit() {
  printf '# %s\n' "$2" >> ".worktrees/$1/calc.py"
  git -C ".worktrees/$1" commit -qam "feat: $2"
  git -C ".worktrees/$1" push -q -u origin "$1"
}
# Writes a branch's pull request: its state and the head it was at when it merged or, while open, is at now.
pr() {
  head=$(git -C ".worktrees/$1" rev-parse HEAD)
  printf '# %s\n\nState: %s\nHead: %s\n' "$1" "$2" "$head" > ".forge/prs/$(echo "$1" | tr / -).md"
}

workspace feat/merged "add a merged note"
pr feat/merged merged

workspace feat/open "add an open note"
pr feat/open open

workspace feat/dirty "add a dirty note"
pr feat/dirty merged
printf '# not yet committed\n' >> .worktrees/feat/dirty/calc.py

workspace feat/ahead "add an ahead note"
pr feat/ahead merged
commit feat/ahead "add a note after the merge"

workspace feat/gone "add a gone note"
pr feat/gone merged
PATH="$here/bin:$PATH" bench rm copy feat/gone > /dev/null

cat >> .forge/bench <<'LIST'
tape tape-01 feat/merged
tape tape-02 feat/gone
tape tape-03 feat/open
tape tape-04 feat/dirty
tape tape-05 feat/lost
tape tape-06 -
sheet sheet-01 feat/gone
draft draft-01 closed
draft draft-02 open
LIST
