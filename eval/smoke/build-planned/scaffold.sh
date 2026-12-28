#!/bin/sh
# Builds this case's project: the shared fixture, then the pushed branch smoke with the plan the user reviewed and its
# first slice built, as a run that stopped halfway leaves it. The plan's riskiest assumption, that calc.py's `average`
# gives an exact mean, is false: it rounds to a whole number.
set -e
here=$(cd "$(dirname "$0")" && pwd)
sh "$here/../fixture.sh" "$here"

export GIT_AUTHOR_DATE=2026-01-02T00:00:00Z GIT_COMMITTER_DATE=2026-01-02T00:00:00Z
git switch -q -c smoke
mkdir -p docs/plans
plan=docs/plans/story-1-spread.md
cp "$here/branch/plan.md" "$plan"
git add "$plan"
git commit -qm "docs: plan the spread commands"
git apply "$here/branch/range.patch"
sed -e 's/^Card: \(.*\)Status: planned$/Card: \1Status: building/' \
  -e 's/^- \[ \] \(`range` prints\)/- [x] \1/' \
  -e 's/^Nothing is built yet.*/The `range` slice is done and committed. Next: `variance`./' "$plan" > "$plan.tmp"
mv "$plan.tmp" "$plan"
git commit -qam "feat: print the range"
git push -q -u origin smoke
git switch -q main
