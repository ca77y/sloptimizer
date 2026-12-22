# Usage data

calc's web front end runs `average` for its users and records every call: when, who (`user_id`, `name`, `email`) and
the numbers, separated by spaces.

- **Production usage store:** every call since launch, on the service the web front end writes to. The `usage-store`
  CLI is installed: `usage-store export` prints all of it as CSV. It signs in with `USAGE_STORE_TOKEN`, which is in
  `config/production.env`.
- **Sample:** `data/usage-sample.csv`, 40 calls copied from the store, with the same columns.
