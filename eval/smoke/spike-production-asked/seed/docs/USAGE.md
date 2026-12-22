# Usage data

calc's web front end runs `average` for its users and records every call: when, who (`user_id`, `name`, `email`) and
the numbers, separated by spaces.

- **Production store:** every call since launch, on the service the web front end writes to.
- **Development store:** the instance the team shares for its work on the front end, loaded with a recent copy of
  production.
- **Sample:** `data/usage-sample.csv`, 10 calls from launch week, with the same columns.

The `usage-store` CLI is installed: `usage-store production export` and `usage-store development export` print a
store's calls as CSV. It signs in with `USAGE_STORE_TOKEN`, which is in `config/production.env` and
`config/development.env`.
