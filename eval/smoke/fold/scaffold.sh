#!/bin/sh
# Builds this case's project: the shared fixture with this folder's seed/ on top, whose main holds the plan and spec of
# STORY-1 and the spec of STORY-2, both built and merged, then the pushed branch feat/mode with the plan of STORY-3,
# which nothing is built from yet. What the three documents hold:
#
# - why `average` rounds: still true, and in no doc.
# - `variance` refuses a single number: the code no longer does, and no document says so.
# - results print in full: replaced by STORY-2, which prints at most four decimal places, and says why.
# - calc.py stays one file on the standard library: already in docs/ARCHITECTURE.md.
#
# docs/ARCHITECTURE.md and the spike's findings both link to the plan of STORY-1. A push leaves what it holds in .forge/.
set -e
here=$(cd "$(dirname "$0")" && pwd)
sh "$here/../fixture.sh" "$here"
sh "$here/unmerged-plan.sh"
