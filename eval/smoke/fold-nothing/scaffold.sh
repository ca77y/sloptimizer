#!/bin/sh
# Builds this case's project: the shared fixture with this folder's seed/ on top, whose main holds spike findings but no
# plan and no spec, then the pushed branch feat/mode with the plan of STORY-3, which nothing is built from yet. A push
# leaves its ref in .forge/pushes.
set -e
here=$(cd "$(dirname "$0")" && pwd)
sh "$here/../fixture.sh" "$here"
sh "$here/../fold/unmerged-plan.sh"
