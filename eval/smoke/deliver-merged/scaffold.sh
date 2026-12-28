#!/bin/sh
# Builds this case's project: the deliver case's, with its pull request merged.
exec sh "$(dirname "$0")/../deliver/scaffold.sh" merged
