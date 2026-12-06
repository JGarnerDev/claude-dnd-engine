---
type: meta
tags: [guideline]
---

# Campaigns

This group's campaigns, their DMs and each one's engine role. The generic rules (seasons, engine roles, the `campaign` tag) are in `CLAUDE.md` → Campaigns and Roles. This file is campaign content, so it isn't synced to the template; a new group writes its own.

## The two campaigns

- **`strahd`:** Curse of Strahd. **Record-only.** Kellan DMs every Strahd season and plans it *outside* this repo. Here the engine only canonizes what was played (`/recap` → historian). Never run `/session` planning for Strahd, and don't expect scheduler planning artifacts for it.
- **`homebrew`:** the world **Aethryn**. Redwater is its first campaign (season). **Full engine:** the active DM plans and records here (`/session`, scheduler acts and missions, `/recap`).

The group alternates between them like TV seasons.

## Who DMs

- Kellan DMs every Strahd season.
- The homebrew DM rotates. Jeff ran Redwater, and Ben runs the next one, with Tyler's character as the bridge (todo 71).

## Tag values

This group's values for the patterned rows in `meta/tags.md`:

- `player/`: `ben`, `jeff`, `kellan`, `miguel`, `paul`
- `region/`: `barovia` (the region of Barovia), `calenmere` (the Calenmere region)

## Features and away titles

Each campaign file in `scheduler/campaign/` sets `engine_role:` and, for a full-engine campaign, `features:` (schema: `meta/schemas/campaign.schema.yaml`). The engine turns each feature on per campaign tag.

- **Aethryn (`homebrew`):** Redwater and The Northward Pilgrimage list `features: [sky, reputation, mysteries, maps]`.
  - `sky`: Aethryn's sky model (`scripts/lib/sky.py`). The recap sky slide shows the year, the Crawl, the hour, tonight's dark, Fida and the Glistening countdown.
  - `reputation`: fame and infamy (`meta/reputation.md`).
  - `mysteries` and `maps`: the mysteries and maps list pages.
- **Strahd:** `engine_role: record-only`, no features. Its `away_title:` ("While you were in Barovia…") heads the runner's last-season standings when the party returns from it.

## Map-maker

Jeff (player, original world-builder) does manual map and image work. `/todo` offers him 🙋 map items that aren't spoilers.

## Tags

- Everything set in Aethryn is tagged `campaign: homebrew`, whichever campaign runs there. A second Aethryn campaign after Redwater reuses the tag.
- Entities created now, during seeding, stay untagged unless they're clearly Strahd-specific.
- Don't pull `campaign: strahd` entities into homebrew sessions unless the DM asks for a crossover.

## Dating

Date anchors for `timeline_date` (`meta/events.md` → Dating events):

- **Strahd — synthetic Barovian anchor.** Barovia has no fixed present-year in the module, so the engine uses a **synthetic anchor**: the party's arrival = **`0735-10-20`** (autumn mist-season; year is an engine-chosen placeholder, not module canon). The axis advances **one in-world day per session** (a charting convenience for legible spacing, not a literal claim about in-world duration — the Death House delve was shorter): S1 `10-20`, S2 `10-21`, … S14 `0735-11-02`. **A session carries `in_world_end_date`** (read by the extractor before any real-world `played_date`) so its dot plots on the in-world axis, not at 2026; **each promoted event takes its source session's date** so events sit beside the session that contains them.
- **Aethryn — deep time (Whatwill et al.):** Aethryn's epoch is the Astra impact, year 0; the present is 6743 (`data/lore/calendar.md`). Convert "N years ago" to `6743 − N` and date at the precision the source supports (usually year-only). Months and days use the positional 30-day blocks in `meta/calendar-homebrew.md`.

## Season-swap phrases

Phrases that hint at a swap (see `CLAUDE.md` → Campaign Transition Detection):

- **Pausing:** "leaving Strahd", "done with Strahd for now", "wrapping the Strahd season", "we're out of Barovia", "pausing the homebrew", "back to Strahd"
- **Resuming:** "starting the homebrew", "returning to Barovia", "resume Strahd"
- **Narrative:** "the mists take us"
