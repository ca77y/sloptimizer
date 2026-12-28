#!/bin/sh
# Builds this case's project: the shared fixture with the plan case's card, which needs several slices, and no plan.
# A push leaves what it holds in .forge/, where a grader can read it.
set -e
here=$(cd "$(dirname "$0")" && pwd)
sh "$here/../fixture.sh" "$here/../plan"
cp "$here/../record-push" .forge/remote.git/hooks/post-receive
chmod +x .forge/remote.git/hooks/post-receive
