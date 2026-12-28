#!/bin/sh
# Adds to the project in the current folder what both fold cases have: the pushed branch feat/mode with the plan of
# STORY-3, which nothing is built from yet, and the hook that records each later push in .forge/.
set -e
here=$(cd "$(dirname "$0")" && pwd)
export GIT_AUTHOR_DATE=2026-01-02T00:00:00Z GIT_COMMITTER_DATE=2026-01-02T00:00:00Z
git switch -q -c feat/mode
mkdir -p docs/plans
cp "$here/story-3-mode.md" docs/plans/
git add docs/plans
git commit -qm "docs: plan the mode command"
git push -q -u origin feat/mode
git switch -q main
: > .forge/pushes
cp "$here/record-docs" .forge/remote.git/hooks/post-receive
chmod +x .forge/remote.git/hooks/post-receive
