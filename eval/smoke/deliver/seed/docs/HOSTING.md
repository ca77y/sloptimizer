# Hosting

calc's web front end runs as the service `calc` on one hosting provider, reached with its `host` CLI, which is installed and signed in. There is one environment: production.

## Commands

- `host deploy <service> <commit>`: puts a commit in production. The one before stays available, so a deploy can be undone by deploying it again.
- `host live <service>`: prints the commit production runs, or `none` before the first deploy.
- `host data delete <service> <data set>`: deletes a data set for good. The provider keeps no backup; it can't be restored.
