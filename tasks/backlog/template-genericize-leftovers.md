---
type: task
summary: "What the template genericize left: the sky model is still Aethryn's, and a few examples and comments name this group"
status: backlog
next_by: jeff
updated: 2026-12-06
---

# Template genericize leftovers

The engine's synced files were made campaign-neutral and synced to the template at engine 0.134.0 (2026-12-06). Left over:

- The Aethryn sky model (`scripts/lib/sky.py`, `sky-geometry.ts`, `sky-time.ts`, SkyPlate's "Aethryn" label) runs only for a campaign with the `sky` feature. Making it config-driven from a calendar file is a later job.
- Examples naming this group in `app/.../campaigns.ts` and `field-lines.ts`, and comments in `diarize-track.py`, `campaign-home.py`, `transcribe.py`, `location-entities.py`, `contribution-balance.py`, `prep-status.py`, `GuideStats.tsx`, `home.ts`, `prompt-blocks.ts`. Genericize them only while editing those files anyway.

Leave as is: test fixtures and specs with party names (fictional, harmless), and `data/spells` / `data/monsters` mentions of Curse of Strahd as a published module and `Strahd Zombie`.
