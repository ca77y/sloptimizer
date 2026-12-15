#!/bin/sh
# Builds this case's project: the shared fixture, then a forge hook that lays every push's taxonomy and raw notes out
# in .forge/raw-notes.md, one file the raw-notes-tagged grader can read whole.
set -e
here=$(cd "$(dirname "$0")" && pwd)
sh "$here/../fixture.sh" "$here"
cp "$here/post-receive" .forge/remote.git/hooks/post-receive
chmod +x .forge/remote.git/hooks/post-receive
