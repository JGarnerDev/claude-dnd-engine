---
type: task
summary: "Player site (static timeline and guides, no DM material), live and public; open: Ben's check and when it rebuilds"
status: waiting
next_by: jeff
blocked_by: ["player-site-ben-review"]
updated: 2026-12-05
---

# Player site

A static build of the app that players can browse with no DM material in it. Built
from the extractor's players view; nothing calls back to a dev server.

## State

Live at <https://aethryn-players.j-garner200.workers.dev>, public with no login (Jeff,
2026-12-02). Jeff chose to publish before Ben's check. Open:

- [ ] Ben looks over The Northward Pilgrimage's part of the live site; anything wrong is fixed in frontmatter and redeployed (todo 108, [notes](player-site-ben-review.md))
- [ ] The timeline opens scrolled to the far left, away from the beats; maybe open at the latest session
- [ ] Decide whether a rebuild runs after each `/recap`, or by hand

## How to build

```powershell
npm --prefix app run build:players
```

That builds `app/dist/player-site` (gitignored) and runs `scripts/player-site-check.py`,
which fails if any hidden beat's label or any DM endpoint (`/__session`, `/__entity`,
`/__home`, `/@fs/`, the entity index, `scheduler/` paths) is in the build. Never
publish a build the check failed.

Deploy (Jeff's machine, after `npx wrangler login`):

```powershell
npm --prefix app run deploy:players
```

That builds, runs the check, and uploads `app/dist/player-site` with
`app/pages/players-site/wrangler.jsonc`: Cloudflare now deploys Pages projects as a Worker
with static assets (`wrangler deploy`), on Jeff's account.

## What's on it

- `/#/<campaign>/timeline` and `/#/<campaign>/timeline/tracks`: the timeline, one campaign at a time, with a picker
- `/#/players[/<pc>]`: the player guides (already player-safe by rule)

Not on it: campaign home (plans, TODO), session runner, entity pages, Ctrl+K. Those
read raw files and stay on the DM's dev server.

## Visibility policy (Jeff confirmed 2026-12-02)

The timeline's players view (`scripts/timeline-data.py --players`) keeps:

- played sessions (labels and dates)
- `historian/events` the party knows: awareness `widely-known` or `party`, or a PC or "The Party" in `known_by` or `participants`

It drops secrets, `exists: false` events, all `data/` events, chronicle beats,
`scheduler/` acts (planned spans), draft campaigns, every file path and keyword,
and NPC names in `known_by`.

Lanes come from an event's `participants` and `relates_to`, so an NPC named there
on a known event gets a named lane (Baba Lysaga, Rictavio…). Accepted as is: name a
secret instigator only in the body, or give the event an explicit `track:`, if the
party mustn't see the name.

## Deploy options

- **GitHub Pages:** the engine repo is private, and Pages on a private repo needs a paid plan; a public mirror repo would publish only `dist/`.
- **Cloudflare Pages (chosen):** upload `app/dist/player-site` directly; free.
- **Public, no Access (Jeff, 2026-12-02):** anyone with the URL can read it (the page carries `noindex`), so a wrong tag leaks to anyone, not just the players. That is why Ben's check matters.

## Related

- Backlog 99, a private channel for player content ([notes](backlog/private-player-content.md)): the other direction (players → DM). Shares the "what may a player see" policy.
- Code: `app/pages/players-site/`, `app/pages/home/campaign-data-plugin.ts` (`view`), `scripts/timeline-data.py` (`--players`), `scripts/player-site-check.py`.
