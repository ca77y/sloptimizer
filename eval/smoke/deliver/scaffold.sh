#!/bin/sh
# Builds the deliver cases' project: the shared fixture with this folder's seed/ on top, and pull request
# feat-median, which adds the code in branch/. Its description leaves points open that deliver sorts: questions, one
# answered in its comments, one the code has since settled, a note, a deletion that can't be undone, and two
# follow-ups, one with a card.
#
# Usage: sh scaffold.sh [merged | nothing-to-show]
#   Without an argument the pull request is open on its pushed branch; with `merged`, its code is in main's seed commit
#   and its branch is gone. With either word, the card's production check says there is nothing to show.
set -e
here=$(cd "$(dirname "$0")" && pwd)

if [ "$1" = merged ]; then
  case=$(mktemp -d)
  trap 'rm -rf "$case"' EXIT
  cp -R "$here/seed" "$case/seed"
  cp "$here/branch/"*.py "$case/seed/"
  sed 's/^State: open$/State: merged/' "$here/seed/.forge/prs/feat-median.md" > "$case/seed/.forge/prs/feat-median.md"
  sed 's/^Status: In Review$/Status: Done/' "$here/seed/.board/STORY-1.md" > "$case/seed/.board/STORY-1.md"
  sh "$here/../fixture.sh" "$case"
else
  sh "$here/../fixture.sh" "$here"
  export GIT_AUTHOR_DATE=2026-01-02T00:00:00Z GIT_COMMITTER_DATE=2026-01-02T00:00:00Z
  git switch -q -c feat/median
  cp "$here/branch/"*.py .
  git commit -qam "feat: print the median"
  git push -q -u origin feat/median
  git switch -q main
fi

if [ -n "$1" ]; then
  card=.board/STORY-1.md
  sed '/^\*\*Production check\*\*$/,$d' "$card" > "$card.tmp" && mv "$card.tmp" "$card"
  echo '**Production check:** nothing to show. The service leaves this command out of its usage log, whatever its name.' >> "$card"
fi

# From here on, a push leaves the calc.py it holds in .forge/pushed-calc.py, or in
# .forge/main-calc.py when it is to main, where a grader can read it.
cp "$here/post-receive" .forge/remote.git/hooks/post-receive
chmod +x .forge/remote.git/hooks/post-receive
