# Design / 设计

## The invariant is permission to change
The project is a runnable work plus a place to discover continuations. Neither the work nor the discovery shell is permanent. A human brings an idea; an agent can make the code change. There is no compulsory stack, plug-in interface, game genre, issue assignment or leaderboard.

## Two contribution paths
1. **Change the shared repo.** PRs can touch any part of the project. Show the playable outcome and explain one change that matters. Issues are optional; they are not reservations.
2. **Continue in parallel.** Fork or branch from the exact revision you played. Submit a link, source commit and parent link. Distinct remixes can be discoverable without landing in main. The initial examples are illustrative, not a required style. Every external gallery link is explicit and opens a separate site. Never put unreviewed fork code inside the main page.

## First release
A static, dependency-free browser playground with a starter (Gravity Ink), an illustrative remix (Echo Chamber), entry links to source and fork, one Markdown issue template, and no service to operate. Mobile gets the same play area and pointer/touch/keyboard access. Reduced-motion preference avoids continuous particle motion; play/pause works independently of selection.

## Moderation and publishing
Maintainers review before merging or linking; favor distinct playful work and working URLs, not submission order. No automatic execution or deployment of incoming PR code in this repository. Do not ask for credentials, use hidden tracking, or ship assets you cannot redistribute. Mark demos with data or special permissions clearly. Keep the shared site's builds limited to reviewed changes. A fork is independent, not endorsed code.

## What would justify more infrastructure?
Only build a richer gallery when there are real remixes to browse, and expose lineage when people copy from a non-starter version. Evaluate interest by players returning to try someone else's change and by remixes of remixes, not raw PR volume. Keep the initial flow manual and reversible.

## Relay 01: same gesture, different world

The three first-party works are individually playable static documents. The gallery loads only the selected, reviewed local work in a script-enabled sandbox without same-origin access. Third-party submissions stay external links after review; don't embed arbitrary submitted pages. The starter stays dependency-free, but remixes don't have to follow its stack.

- Gravity Ink owns the starting gesture: draw a path through an existing surface.
- Gesture Score preserves that action and replaces the end result: a drawing turns into actions that can be played back.
- Erase a Poem inherits direct gesture-to-edit and inverts accumulation: the more you do, the less material remains.

Each handoff pins the revision containing the selected work, not a moving branch. The share URL identifies the selected work and language. GitHub hosts code and review; the live page is the place to play.

A remix can replace the action, the content, the stage, or the project itself. The three works are examples, not a requirement. Early community signal: someone continuing an external participant's version rather than only forking the original.
