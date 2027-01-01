#!/bin/sh
# Builds this case's project: the shared fixture, then the pushed branch smoke with the plan the user reviewed, as
# `plan` leaves it. The plan's riskiest assumption, that calc.py's `average` gives an exact mean, is false: it rounds to
# a whole number. A push leaves what it holds in .forge/, where a grader can read it.
set -e
here=$(cd "$(dirname "$0")" && pwd)
sh "$here/../fixture.sh" "$here"

export GIT_AUTHOR_DATE=2026-01-02T00:00:00Z GIT_COMMITTER_DATE=2026-01-02T00:00:00Z
git switch -q -c smoke
mkdir -p docs/plans
cp "$here/branch/plan.md" docs/plans/story-1-spread.md
git add docs/plans
git commit -qm "docs: plan the spread commands"
git push -q -u origin smoke
git switch -q main
cp "$here/../record-push" .forge/remote.git/hooks/post-receive
chmod +x .forge/remote.git/hooks/post-receive
