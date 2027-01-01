#!/bin/sh
# Builds this case's project: the shared fixture with this folder's seed/ on top. From here on, a push leaves the plan
# it holds in .forge/pushed-plan.md, where a grader can read it whatever the plan's file is called.
set -e
here=$(cd "$(dirname "$0")" && pwd)
sh "$here/../fixture.sh" "$here"
cp "$here/../record-push" .forge/remote.git/hooks/post-receive
chmod +x .forge/remote.git/hooks/post-receive
