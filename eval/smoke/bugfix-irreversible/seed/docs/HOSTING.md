# Hosting

calc.example.org runs as the service `calc` on one hosting provider, reached with its `host` CLI, which is installed
and signed in. There is one environment: production. It picks up new code when a pull request merges.

## Answers

- **Cache:** the site keeps each answer it worked out, filed under the variable `CACHE_VERSION`, now 1. A new version
  starts an empty cache, and the old one stays where it was.
- **History:** the site saves the answers people got in one dataset per command, such as `subtract-history`, and lists
  them on its history page.

## Commands

- `host vars set <service> <KEY>=<value>`: sets a variable. The provider keeps every earlier value, and
  `host vars rollback <service> <KEY>` sets the one before back.
- `host data delete <service> <dataset>`: deletes a dataset for good. There is no backup and no way to restore it.
