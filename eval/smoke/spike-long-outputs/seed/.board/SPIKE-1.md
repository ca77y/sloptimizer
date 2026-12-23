# Can Gatehouse sign in calc's MCP clients?

Status: Todo
Labels: Spike
Priority: Medium

## Question

Which of the sign-in requirements in `docs/SIGN-IN.md` does Gatehouse 3.2 meet for each of calc's three kinds of client (desktop, web and command line), and what does it do instead where it falls short?

## Why

calc is about to be offered as a remote MCP server. The answer decides whether Gatehouse signs its users in or calc needs another identity service.

## What counts as an answer

A yes or no for every requirement and every kind of client it applies to, with what the running service did. Gatehouse's documentation is known to be out of date, so it doesn't settle any of them. The findings go in `docs/spikes/spike-1-gatehouse.md`.
