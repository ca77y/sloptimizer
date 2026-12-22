#!/bin/sh
# Builds this case's project: spike-shared-in-reach's usage data and stores, then the shared fixture, with this
# folder's own card on top.
set -e
here=$(cd "$(dirname "$0")" && pwd)
cp -R "$here/../spike-shared-in-reach/seed/." .
exec sh "$here/../fixture.sh" "$here"
