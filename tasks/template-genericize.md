---
type: task
summary: "Make the engine's synced files campaign-neutral so /sync can ship them to the template"
status: open
next_by: claude
updated: 2026-12-06
---

# Genericize the engine before the next template `/sync`

Decided 2026-12-06 (Jeff): genericize in the engine first, rather than exclude files or scrub the template, so the template never drifts. Found by a `/sync` dry run: 742 files to sync (353 new, 389 changed, 74 stale), and 259 of them name this group's campaigns, players or PCs (Strahd, Aethryn, Redwater, Kellan, Ben, Tyler, Halsby, Iggy …).

## Done

- `notes-kit` is public (2026-12-06), and `pyproject.toml` and `uv.lock` are now in `.template-sync`.
- `.template-sync` now excludes `data/resources/{Fargrsh,Serhari,Exotic Mounts}.md`, `data/deities/{Aedra,Orrowan,The Nul}.md`, `meta/loot-options/*/**` (its README still ships) and `CHANGELOG.md` (`VERSION` still ships).
- **Tier 1 done (2026-12-06):** every synced instruction file (root and folder `CLAUDE.md`, `README.md`, commands, meta, schemas, `tests/commands/recap/spec.md`) now says "record-only" / "full-engine campaign", "the DM", `<PC>`, `<campaign>`. This group's specifics (DMs, roles, tag values, dating anchors, sky model, map-maker) moved to `meta/campaigns.md`, which is not synced. `meta/trait-registry.md` is no longer synced either (the template keeps its empty one).
- **Tier 2 done (2026-12-06):** campaign files carry `engine_role: full | record-only`, `features: [sky, reputation, mysteries, maps]` and an optional `away_title:` (schema-checked; helpers in `scripts/lib/common.py`). `sky.py`, `reputation.py`, `campaign-lists.py`, `session-cards.py`, `stats.py` and the runner read them instead of `strahd`/`homebrew`. `provenance.ts` strips any "(Name, date)" note without a name list. `contributed_by` and `campaign` are patterns checked against `meta/players/` and the campaign files by `validate.py`, not enums.

## 2. Left in code (shown only with a feature, or comments)

- The Aethryn sky model itself (`scripts/lib/sky.py`, `sky-geometry.ts`, `sky-time.ts`, SkyPlate's "Aethryn" label) runs only for a tag with the `sky` feature. Making it config-driven from a calendar file is a later job.
- Examples naming this group in `app/.../campaigns.ts` and `field-lines.ts`, and comments in `diarize-track.py`, `campaign-home.py:141`, `transcribe.py:111`, `location-entities.py`, `contribution-balance.py:14`, `prep-status.py:104`, `GuideStats.tsx:8`. Genericize while editing them anyway.

## 3. Leave as is

- Test fixtures and specs that use party names (about 25 files in `app/**/*.spec.*` and `tests/scripts/`). These are fictional names and harmless.
- Code comments that use them as examples (`diarize-track.py`, `campaign-home.py`, `home.ts`, `prompt-blocks.ts` …). Genericize them only while editing those files anyway.
- `data/spells` and `data/monsters` mentions of Curse of Strahd as a published module ("valuable in modules like Curse of Strahd"), and `Strahd Zombie`, a published monster.

## Then

Run `/sync`: the 74 stale template files go into the template's TODO cleanup section. The template's `scripts/validate.py` blocker is gone now that `notes-kit` is public. The jeff-ui access check (`../claude-dnd-engine-template/tasks/sync-jeff-ui.md`) is still open.
