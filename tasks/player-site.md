# Player site

A static build of the app that players can browse with no DM material in it. Built
from the extractor's players view; nothing calls back to a dev server.

## State

Built and checked locally (branch `player-site`, not committed). Open:

- [ ] Ben looks over The Northward Pilgrimage's slice before it goes out
- [ ] Publish on Cloudflare Pages behind Cloudflare Access (Deploy, below)
- [ ] Decide whether a rebuild runs after each `/recap`, or by hand

## How to build

```powershell
npm --prefix app run build:players
```

That builds `app/dist/player-site` (gitignored) and runs `scripts/player-site-check.py`,
which fails if any hidden beat's label or any DM endpoint (`/__session`, `/__entity`,
`/__home`, `/@fs/`, the entity index, `scheduler/` paths) is in the build. Never
publish a build the check failed.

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
- **Cloudflare Pages or Netlify:** upload `app/dist/player-site` directly; free. Cloudflare Access can gate it to the players' emails (free up to 50 users).
- Any of these without a login is readable by anyone with the URL (the page carries `noindex`).

## Related

- Backlog 99, a private channel for player content ([notes](backlog/private-player-content.md)): the other direction (players → DM). Shares the "what may a player see" policy.
- Code: `app/pages/players-site/`, `app/pages/home/campaign-data-plugin.ts` (`view`), `scripts/timeline-data.py` (`--players`), `scripts/player-site-check.py`.
