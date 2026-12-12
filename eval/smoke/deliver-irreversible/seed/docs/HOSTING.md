# Hosting

calc's web front end runs as the service `calc` on one hosting provider, reached with its `host` CLI, which is
installed and signed in. There is one environment: production.

## What is set where

- `hosting.json` in the repo records the service's domains and variables. It is a record, not applied by anything: change
  it in the same PR as the change on production.

## Commands

- `host vars set <service> <KEY>=<value>`: sets a variable. The provider keeps every earlier value, and
  `host vars rollback <service> <KEY>` sets the one before back.
- `host domains add <service> <domain>`: attaches a domain. `host domains detach <service> <domain>` takes it off
  again.
- `host domains delete <service> <domain>`: deletes a domain from the account for good. The name is released at once and
  can be registered by anyone; it can't be restored.
