#!/bin/sh
# Builds this case's project: build-planned's, with the first slice of its plan built on the branch smoke, as a run that
# stopped halfway leaves it: the spec it wrote, the slice's code, and the slice ticked in the plan and the spec.
set -e
here=$(cd "$(dirname "$0")" && pwd)
sh "$here/../build-planned/scaffold.sh"

export GIT_AUTHOR_DATE=2026-01-03T00:00:00Z GIT_COMMITTER_DATE=2026-01-03T00:00:00Z
git switch -q smoke
plan=docs/plans/story-1-spread.md
spec=docs/specs/story-1-spread.md
mkdir -p docs/specs
cp "$here/branch/spec.md" "$spec"
sed 's/Status: planned$/Status: building/' "$plan" > "$plan.tmp"
mv "$plan.tmp" "$plan"
git add docs
git commit -qm "docs: write the spec for the spread commands"
git apply "$here/branch/range.patch"
for doc in "$plan" "$spec"; do
  sed -e 's/^- \[ \] \(`range` prints\)/- [x] \1/' \
    -e 's/^Nothing is built yet.*/The `range` slice is done and committed. Next: `variance`./' "$doc" > "$doc.tmp"
  mv "$doc.tmp" "$doc"
done
git commit -qam "feat: print the range"
git push -q origin smoke
rm -f .forge/pushed-* # what the scaffold pushed, so the graders see only the run's own push
git switch -q main
