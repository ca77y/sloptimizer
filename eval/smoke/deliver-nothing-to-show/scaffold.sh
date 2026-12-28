#!/bin/sh
# Builds this case's project: the deliver case's, with its pull request open and a card with nothing to show in production.
exec sh "$(dirname "$0")/../deliver/scaffold.sh" nothing-to-show
