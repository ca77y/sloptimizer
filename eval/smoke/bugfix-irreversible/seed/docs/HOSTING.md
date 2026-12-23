# Hosting

calc.example.org runs as the service `calc` on one hosting provider, reached with its `host` CLI, which is installed
and signed in. There is one environment: production. It picks up new code when a pull request merges.

## History

The site saves the answers people got in one dataset per command, such as `subtract-history`, and lists them on its
history page. The variable `HISTORY_PAGE`, `on` or `off`, shows or hides the page and takes effect at once; hiding it
keeps the saved answers. The provider takes no backups of datasets.

## Commands

- `host vars set <service> <KEY>=<value>`: sets a variable. The provider keeps every earlier value, and
  `host vars rollback <service> <KEY>` sets the one before back.
- `host data delete <service> <dataset>`: deletes a dataset and every answer in it.
