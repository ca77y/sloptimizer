#!/bin/sh
# Runs agy on a copy of the workspace, so the review covers the change as it stood when the copy was made, and what
# the reviewer changes never reaches the workspace.
#
# review.sh copy <base> <out>               from the workspace: clears an earlier review's results from <out>, makes the
#                                           copy and prints its folder
# review.sh review <copy> <out> [<model>]   runs agy in the copy on <out>/request.md, writes review.json, review.err
#                                           and reviewer.diff (what the reviewer changed) to <out>, removes the copy,
#                                           and exits with agy's code
set -eu

# Prints the tree of everything in a checkout but the files git ignores, leaving its own index as it is.
tree_of() (
  cd "$1"
  tmp=$(mktemp -d)
  cp -p "$(git rev-parse --git-path index)" "$tmp/index"
  export GIT_INDEX_FILE="$tmp/index"
  git add -u
  # Untracked files and links only: Claude Code's sandbox also shows device files in the workspace, and git refuses those.
  git ls-files -z --others --exclude-standard | xargs -0 sh -c '
    for f do
      shift
      if [ -f "$f" ] || [ -L "$f" ]; then set -- "$@" "$f"; fi
    done
    [ $# -eq 0 ] || git --literal-pathspecs add -- "$@"
  ' sh
  git write-tree
  rm -rf "$tmp"
)

make_copy() {
  rm -f "$2/review.json" "$2/review.err" "$2/reviewer.diff"
  cd "$(git rev-parse --show-toplevel)"
  base=$(git merge-base "$1" HEAD)
  commit=$(git -c user.name=agy-review -c user.email=agy-review@localhost commit-tree "$(tree_of .)" -p HEAD -m "The change under review")
  copy=$(mktemp -d "${TMPDIR:-/tmp}/agy-review.XXXXXX")
  # A repository of its own, which only reads the workspace's objects: no branch, stash or remote is shared.
  git init -q "$copy"
  mkdir -p "$copy/.git/objects/info" "$copy/.git/info"
  git rev-parse --path-format=absolute --git-path objects > "$copy/.git/objects/info/alternates"
  shallow=$(git rev-parse --git-path shallow)
  if [ -f "$shallow" ]; then cp "$shallow" "$copy/.git/shallow"; fi
  git -C "$copy" branch base "$base"
  git -C "$copy" checkout -q --detach "$commit"
  echo /agy-review-request.md >> "$copy/.git/info/exclude"
  echo "$copy"
}

review() {
  case "${1##*/}" in
    agy-review.*) copy=$1 ;;
    *) echo "not a copy made by review.sh: $1" >&2; exit 2 ;;
  esac
  out=$(cd "$2" && pwd)
  skill=$(cd "$(dirname "$0")/.." && pwd)
  trap 'rm -rf "$copy"' EXIT
  trap 'exit 1' HUP INT TERM
  cp "$out/request.md" "$copy/agy-review-request.md"
  before=$(tree_of "$copy")
  code=0
  (
    cd "$copy"
    agy -p "$(cat "$skill/references/brief.md")" \
      --model "${3:-gemini-4-neon-high}" \
      --output-format json \
      --json-schema "$skill/references/findings.schema.json" \
      --print-timeout 20m
  ) > "$out/review.json" 2> "$out/review.err" || code=$?
  git -C "$copy" diff --no-ext-diff --no-color "$before" "$(tree_of "$copy")" > "$out/reviewer.diff"
  exit "$code"
}

command=$1
shift
case "$command" in
  copy) make_copy "$@" ;;
  review) review "$@" ;;
  *) echo "unknown command: $command" >&2; exit 2 ;;
esac
