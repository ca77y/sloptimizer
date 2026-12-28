---
name: shape
description: Turns an idea, request, bug report or open question into a well-formed card on the project's board, of a type its board declares, and files it. Use when asked to create, file or reshape a card, ticket or issue, or when a card's open questions have been answered.
---

# Shape

A card says why and what; the how belongs to whoever builds it. Your output is the card on the board. The project's `docs/BOARD.md` says how the board is reached, what you may write to it, and which types of card it has; read it first. Carry the work through to the filed card in one go: work through an ordinary obstacle, such as a failing tool call, file a choice only the user can make as an open question and carry on, and stop early only when you can't go on without the user.

## Pick the type

`docs/BOARD.md` declares the types of card, each with the path of its template; that list is the whole set of types this project has. The user names the type; otherwise take the declared type whose template fits the request, or the default the board names. A named card keeps its type. Open the type's template at the path the board gives it, for the card's layout, the bar before writing it, and its checklist.

## Know before you write

Read the project's docs, library and code as they stand on the default branch `docs/GIT.md` names, whatever branch the checkout is on: `git fetch`, then `git show origin/<default branch>:<path>`. A card is built from that branch, so a rule or a change that exists only on an unmerged branch isn't one the card can count on.

Learn enough to say whether this card should exist, what it relates to, and what it must fit:

- the board, for cards that duplicate, overlap or must come before or after it;
- the project library (`library/_meta/index.md`), for research on the topic;
- docs and code, to learn whether the product already does this;
- the architecture rules the project declares, usually in a doc its `AGENTS.md` or `CLAUDE.md` points to, to check the draft against each.

For a named card, read it with its comments and apply the answers they give to its open questions.

When a card already holds the same outcome for the same people, return that card and stop. A partial overlap becomes a relation.

When the request is complex, how it is cut is the user's choice, and yours is to suggest. It is complex when it holds more than one outcome that could ship on its own, or when it needs several slices and a wrong decision early on would waste most of the build. File it as one card that covers all of it, whatever bar on size the template sets, and recommend one of two ways on, with the reason and what the other would give:

- the `split` skill, when parts are worth having alone, or the user would want to review or stop between them: several cards, each its own pull request;
- the `plan` skill, when the parts lean on each other or are worth little apart: one plan to review, then one build and one pull request.

Put the recommendation in your report, with the command that starts each, and in a comment on the card, so it is there when someone picks the card up. When the request already makes the choice, follow it: asked to split, call the Skill tool with `slopmaxx:split` on the request, and the cards it files are your output; asked to keep the work whole, file the one card and name `plan` as the next step.

## Write it

- Settle anything that leaves what the card delivers, and for whom, unchanged, and state it so a reader can object: under Assumptions when the template has that section, in your report otherwise. Anything that would change the outcome is an open question, and the card is filed with them: under Open questions when the template has that section, as a comment on the card otherwise.
- When the request conflicts with an architecture rule, the card names the rule: as the reason its scope follows the rule rather than the request, or as an open question when following it would change the outcome. A card that fits every rule says nothing about them.
- Describe behaviour as users see it; the code moves while the card waits.
- Keep only sentences that earn their place.

## Review

Have the draft reviewed by someone who didn't write it: the `reviewer` agent. Brief it with the draft, the checklist from the type's template, and the project root, and keep your reasoning out of the brief.

Fix what holds up, preferring a cut to an addition. What can't be settled becomes an open question. One round.

## File it

Create or update the card through the bindings in `docs/BOARD.md`: the status it gives new cards, the label from the type's template frontmatter, its priority as the template sets it (the frontmatter default, adjusted by any rule the template gives), the template's filled block as the description, and a relation to each card it overlaps or depends on. A spike blocks each card whose question it answers, including a card that only assumes the answer, so the board shows what waits on it. The link is the whole change to a blocked card until the spike has answered. Leave the transitions it reserves for the user to the user.

Report the card's link, its assumptions, its open questions, and for a complex request the way on you recommend. Open questions are answered on the card, and shape then runs on it again.
