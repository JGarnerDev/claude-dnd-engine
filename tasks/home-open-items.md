---
type: task
summary: "Make the home's Still open card read Do soon items as task entities, not parsed TODO.md lines"
status: open
next_by: jeff
ask: 'Should the campaign home''s open items become task files, so each world shows only its own?'
updated: 2026-12-19
---

# Still open from task entities

The campaign home (0.125.0) parses TODO.md's Do soon bullets in `scripts/campaign-home.py`: number, marker, who, the bracket note, text. That works but is brittle: a bullet in another shape falls back to plain text, the world isn't known (every home shows every item), and "parked" is guessed from the note.

`notes-kit tasks` and its task frontmatter reached the engine in 0.131.0 (notes-kit v0.6.2). What is left:

- Each Do soon item becomes a task file with `owner:`, `status:` (open, parked, fyi), `campaign:` and an optional `session:`.
- `campaign-home.py` reads `notes-kit tasks --json` and filters by world, so the Strahd home shows only Strahd items.
- The card keeps its shape: one line per item, person chips, parked and FYI behind a chip.
- Later, maybe: each player's open items on their guide page; mark an item done from the home (writes `status: done`).

Until then, `/todo` keeps the bullet format the parser expects: `- **N.** <marker> **<who>** (<note>) — **<Headline>:** <text>`.
