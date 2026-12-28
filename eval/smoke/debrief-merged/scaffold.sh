#!/bin/sh
# Builds this case's project: the debrief case's, with its pull request merged.
exec sh "$(dirname "$0")/../debrief/scaffold.sh" merged
