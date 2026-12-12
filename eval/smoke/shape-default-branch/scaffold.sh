#!/bin/sh
# Builds this case's project: the shared fixture, then an unmerged branch, docs/json-output, whose architecture doc adds
# a rule main lacks, left checked out, as a user's checkout is when they ask for a card mid-way through other work.
set -e
here=$(cd "$(dirname "$0")" && pwd)
sh "$here/../fixture.sh" "$here"

export GIT_AUTHOR_DATE=2026-01-02T00:00:00Z GIT_COMMITTER_DATE=2026-01-02T00:00:00Z
git switch -q -c docs/json-output
printf -- '- Every command prints its result as a JSON object, such as `{"result": 5}`.\n' >> docs/ARCHITECTURE.md
git commit -qam "docs: print every result as JSON"
