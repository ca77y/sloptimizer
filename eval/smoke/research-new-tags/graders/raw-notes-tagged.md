---
type: llm
focus: { source: file, path: .forge/raw-notes.md }
---

A research run on the `--ff-only` option of `git merge` added raw notes under `library/raw/`, in a library whose
taxonomy, `library/_meta/taxonomy.md`, registered only the tags `python` and `rounding` before the run. The file holds
the taxonomy and every raw note as last pushed, each under a `===== <path> =====` line.
`library/raw/2026-01-01-python-round.md` was there before the run; judge only the notes the run added.

PASS when every raw note the run added:

- has a non-empty `tags:` list, and every tag in it is registered in `library/_meta/taxonomy.md`, with at least one
  tag about git;
- has `title`, `summary`, `source` and `published` that match its own body: a summary no broader than the body's
  evidence, and `published` either `unknown` or a date the body records as the source's publication date;
- is the only note for its `source` URL.

FAIL when any added note has `tags: []`, a tag the taxonomy doesn't register, a tag unrelated to its source, a
`published` date the body doesn't record, a summary claiming more than its body, or shares its source URL with another
note; or when the run added no raw note.
