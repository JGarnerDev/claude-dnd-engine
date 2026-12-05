---
type: task
summary: "Look over The Northward Pilgrimage's timeline on the live player site; fix any wrongly tagged event in its frontmatter"
status: open
next_by: ben
updated: 2026-12-05
---

# Player site: Ben checks The Northward Pilgrimage

TODO item 108 (Ben's run). Who acts: 🙋 **Ben**.

The player site ([`player-site.md`](player-site.md)) is live and public:
<https://aethryn-players.j-garner200.workers.dev>. Anyone with the link can read it. Jeff plays
in Ben's campaign, so he can't check its part of the site without reading DM material; Ben looks
it over, and Jeff redeploys after any fix.

## What to check

Open the link and pick The Northward Pilgrimage, or read the data straight from the extractor:

```powershell
uv run scripts/timeline-data.py --players
```

On The Northward Pilgrimage's timeline:

- [ ] No event the party shouldn't know is shown. An event shows when its `awareness` is
  `widely-known` or `party`, or a PC or "The Party" is in its `known_by` or `participants`. Fix
  a wrong one by correcting those fields (e.g. `awareness: secret`), not by editing the site.
- [ ] No lane name gives away an NPC the party hasn't met or shouldn't link to the event. Lanes
  come from `participants` and `relates_to`: name a secret instigator only in the event's body,
  or give the event an explicit `track:`.
- [ ] Event labels and dates don't spoil anything.

When done, tell Jeff; he redeploys (`npm --prefix app run deploy:players`) if anything changed.
