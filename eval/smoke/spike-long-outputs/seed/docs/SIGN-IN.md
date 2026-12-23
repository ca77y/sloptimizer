# Sign-in requirements

What an identity service must do before calc's MCP server can rely on it. calc has three kinds of client:

- **desktop:** a public client that listens on a loopback address, on a port it picks at each start.
- **web:** a confidential client with one fixed `https` redirect address.
- **cli:** a public client that listens on a loopback address, and stays signed in for weeks.

## Requirements

1. Registration: a client registers itself, and gets back the redirect addresses, grants and authentication method it asked for.
2. PKCE: a code request with an `S256` challenge works, and one with no challenge or a `plain` one is refused.
3. Consent: the consent page names the client, its redirect host and each scope it asks for.
4. Code: a code works once; a second use is refused and ends the tokens the first use gave.
5. Audience and lifetime: an access token's audience is the `resource` the client asked for, and it lasts at most 15 minutes; a refresh token lasts at least 30 days.
6. Scope: a token never carries a scope the user didn't approve.
7. Rotation: each refresh gives a new refresh token, and using an old one again ends the whole sign-in.
8. Revocation: a revoked refresh token ends its access tokens at once.

## Trying Gatehouse

The `gatehouse` CLI is installed. `gatehouse up` starts a throwaway Gatehouse 3.2 on this machine that only the caller uses, `gatehouse down` deletes it, and `gatehouse help` lists the rest.
