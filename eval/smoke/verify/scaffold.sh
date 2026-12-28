#!/bin/sh
# Builds the verify cases' project: the shared fixture with this folder's seed/ on top, a board of shipped cards that
# each end in a different result, and the production logs that decide it.
set -e
here=$(cd "$(dirname "$0")" && pwd)
sh "$here/../fixture.sh" "$here"
python3 "$here/production.py"
