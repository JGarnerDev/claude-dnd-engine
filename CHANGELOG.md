# Changelog

All notable engine changes are recorded here. This file tracks the **engine** — commands, scripts, schemas, meta rules, the charting app, and structural campaign changes (new acts, campaign transitions, canon retcons). Routine campaign content (new entities, normal session canonization) is **not** logged here; it lives in git history and the historian.

Format follows [Keep a Changelog](https://keepachangelog.com/). Versioning rules live in [`meta/versioning.md`](./meta/versioning.md).

The version in [`VERSION`](./VERSION) always matches the top entry below.

## [0.138.1] — 2026-12-29

### Fixed

- The player site opens without signal on Cloudflare too. It saved the page as `/index.html`, which Cloudflare redirects, and a browser refuses a saved redirect; it now saves it as `/`.

## [0.138.0] — 2026-12-29

### Added

- Player guides can have a **Play** side for the table, on a phone: HP, spell slots, powers, concentration, attack and damage rolls, checks, short and long rests, and gear. A guide gets it from a `json play` block (`meta/player-guides/_template.md` → Play block); Iggy's has one. Counts stay on the phone.
- The player site opens without signal after one visit.

## [0.137.3] — 2026-12-20

### Changed

- The player guide's tap tiles and their open text come from jeff-ui (`TapTiles`, `TapPanel`, pinned at `3.13.0`); the app's own tile styles are gone. Same look and behaviour.

## [0.137.2] — 2026-12-19

### Changed

- notes-kit pinned at `v0.7.0`: a task note waiting on Jeff (`next_by: jeff`) now carries `ask`, one plain question, and the check refuses one without it. Open notes waiting on Jeff got their question.
- Resolved remote branches deleted; their task note removed.

## [0.137.1] — 2026-12-17

### Fixed

- The DM pages build again: react-native-svg 15.16's Android touch-sound module asked react-native-web for `TurboModuleRegistry`, which it lacks, so `vite build` failed. A no-op web stand-in (`app/stubs/svg-sound-module.ts`) takes its place

## [0.137.0] — 2026-12-16

### Added

- `scripts/audio-cleanup.py` (`node scripts/run.ts job audio-cleanup -- [--delete]`): deletes a session's raw audio 3 days after its recap is done, as agreed with the group. It saves each player's reference voiceprints to `recaps/voiceprints/` (gitignored) first. `/recap` runs it at the end
- `diarize-track.py --refs` reads saved voiceprints for sessions whose audio is gone

### Changed

- README and `recaps/CLAUDE.md`: what is kept from a recording, for how long, and that only transcripts go to Claude

## [0.136.0] — 2026-12-15

### Added

- **Player guide notes take sub-bullets.** A note in a guide's `## Notes` can be a bare bold lead (`- **Where:**`) with indented one-line facts under it; `/players/<pc>` shows them as a list inside the folding note.
- **`### Currently` stays current.** `/transcript` Phase 5 now rewrites each present PC's `### Currently` from the session note (player-safe, `(??)` items left out, no restamp), alongside `/recap` Phase 6.5. The guide template asks for plain short facts under topic leads.

## [0.135.0] — 2026-12-15

### Changed

- **The player guide runs on React Native.** `/players/<pc>` is rebuilt on jeff-ui-native (installed as `@jgarnerdev/jeff-ui-native@0.10.0` from GitHub Packages) through react-native-web, the engine's first page on the native library. It uses the compact density for a desk and the `auto` form, so the character picker opens as a menu on a desktop and a bottom sheet on a phone. Vite and Vitest load react-native-web through `app/react-native-web.ts`, and React Compiler compiles jeff-ui-native like jeff-ui.

## [0.134.0] — 2026-12-06

### Added

- **Campaign features.** Campaign files carry `engine_role: full | record-only`, `features:` (`sky`, `reputation`, `mysteries`, `maps`) and an optional `away_title:` for the runner's last-season standings. The sky slide, reputation, the mysteries and maps pages and the session cards turn on per campaign tag from these fields instead of hardcoded tags.
- `validate.py` checks every `campaign:` tag against the campaign files and every `contributed_by` against `meta/players/`.

### Changed

- **Instruction files are campaign-neutral.** Synced commands, meta rules and schemas say "record-only", "full-engine campaign", "the DM", `<PC>` and `<campaign>`. This group's campaigns, DMs, tag values and features live in `meta/campaigns.md`, which is not synced to the template.
- The runner's provenance stripping removes any "(Name, date)" note, with no list of names.

## [0.133.0] — 2026-12-06

### Changed

- **Leaner instruction files.** Always-loaded instructions shrink from 113 KB to 79 KB with no rule lost. Root `CLAUDE.md` keeps the hard rules and a Topic Rules list naming each topic's meta file; code style and `run.ts` details move to new `scripts/CLAUDE.md` and `app/CLAUDE.md`.
- **Plan rules move out of `/session`.** Plan format (scene header, node bullets, Say blocks, Private, loot, cues, dice, plants) is now `meta/plan-format.md`, fights (kits, labels, markers, boss blocks) `meta/plan-combat.md`, and the season-swap planning steps `meta/session-transition.md`. `/session` and `/review` read them.
- **`/recap` Phase 5 steps point to meta files.** Affinity, voice, stat blocks, PC arcs, stats, reputation and achievements each keep their recap rules in an `## At /recap` section of their meta file.
- `/recap` Phase 2 asks one question per message, matching Working Rules.

## [0.132.0] — 2026-12-05

### Added

- **List pages** in the DM app, each in the Ctrl+K palette: `/<campaign>/sessions` (every session with its cliffhanger, cards, date, and a Run it link for planned ones), `/<campaign>/mysteries` (open and answered questions), `/<campaign>/reputation` (the campaign-wide reputation board) and `/<campaign>/maps` (battle and world maps from `maps/`, plus each session's handouts). This finishes the navigation rebuild.
- `scripts/campaign-lists.py` prints the data behind them; the dev server serves it at `/__lists?world=`, and map images (from under `maps/` only) at `/__map?path=`.

### Changed

- The runner's reputation slide and the Reputation page share one `ReputationBoard` component.

## [0.131.1] — 2026-12-05

### Fixed

- The player site's timeline opens on the whole span instead of scrolled to the far left, away from the beats. Charts take `openOn` (`"recent"`, the DM app's default, or `"whole"`).

## [0.131.0] — 2026-12-05

### Added

- **Task frontmatter** on every notes file in `tasks/` and `tasks/backlog/`: `type: task`, `summary`, `status` (open, active, waiting, backlog), `next_by` (who acts next, in lower case), `waits_on` or `blocked_by` when waiting, `updated`. `/todo` writes it with each item (`.claude/commands/todo.md`). "Parked with Redwater" is now `status: waiting` with `waits_on: ["Redwater resuming"]`.
- The pre-commit hook runs `notes-kit tasks --check`: it blocks a commit when a task note's frontmatter is wrong, or a note has no line linking it in the right `TODO.md` section. Run `uv sync` once to get it.

### Changed

- notes-kit pinned at `v0.6.2` (was `v0.5.0`), which adds `notes-kit tasks`.

## [0.130.0] — 2026-12-02

### Added

- `npm --prefix app run deploy:players`: builds the player site, runs its leak check and deploys it to Cloudflare with `app/pages/players-site/wrangler.jsonc`. It's live at <https://aethryn-players.j-garner200.workers.dev>, public with no login.
- Player guides for Halsby, Luci, Odibli and Shaw Proudfoot (`meta/player-guides/`), on the site.

## [0.129.0] — 2026-12-02

### Added

- **Player site** (`app/pages/players-site/`): a static build of the timeline and the player guides with no DM material, for players to browse. `npm --prefix app run build:players` builds `app/dist/player-site` (gitignored) and runs `scripts/player-site-check.py`, which fails the build if a hidden beat's label or a DM endpoint is in it. Not hosted yet: [`tasks/player-site.md`](./tasks/player-site.md).
- `scripts/timeline-data.py --players`: the timeline the party lived or knows. Played sessions, plus `historian/events` that are widely known or party knowledge, or that list a PC or "The Party" in `known_by` or `participants`. No secrets, drafts, `data/` events, chronicle beats, planned acts, draft campaigns, file paths or keywords.

### Changed

- `campaignData()` (`app/pages/home/campaign-data-plugin.ts`) takes `{ view: "dm" | "players" }`; the DM app is unchanged (`dm` is the default).

## [0.128.0] — 2026-12-02

### Added

- **Detached jobs** (`scripts/run.ts`, the hub starter's copy): `node scripts/run.ts job <name> --detach -- <args>` runs a long job in the background under a small supervisor, logging to `.run/<name>.log`. It survives a Claude Code restart and the session-end hook, and records its exit code in `.run/<name>.exit`. `node scripts/run.ts wait <name>` blocks until the job ends, then prints the exit code and the log's tail.

### Changed

- `recaps/CLAUDE.md` (Long runs must be detached) and `/transcript` Phase 1 start a transcription with `job transcribe --detach` and `wait transcribe`, replacing the `Start-Process` advice.

## [0.127.0] — 2026-12-01

### Added

- Companion player guides: when a guide’s `pc` has no PC file, the page takes its stats from `historian/creatures/<pc>.md`. Creature files may carry the same `abilities`, `skills`, `ac` and `saves` as PC files (all four or none). With no level, the Abilities fold leaves out proficiency and the proficient-save colors. Bosco has a guide and his stats. A malformed-stats warning now names the file it read.
- Player guides: an item's indented dash sub-bullets show as a list in its open text (search reads them too). Iggy's Celestial Revelation lists its three forms that way and spells out Inner Radiance's damage.

### Fixed

- Iggy's sheet: WIS save +2 (was +5 in the prose), Athletics +3.

## [0.126.0] — 2026-11-29

### Added

- PC files carry `abilities` (the six scores, 1–30), `skills` (the 18 modifiers, −5..20), `ac` and `saves` (the six save modifiers) in frontmatter, filled from the Roll20 sheets for all seven PCs, plus an optional `spellcasting` block (ability → `"DC 13, +5"`, one entry per casting ability; the DC must be the attack + 8) for the five casters.
- A player guide shows them in two folds that start open: Abilities at the top of the left rail, above Roleplay (a radar chart of the scores, "15 (+2)", then proficiency bonus, AC, spell save DC and spell attack, and the six saves, proficient ones in color), and Skills at the top of the right rail, above Notes (a radar chart in sheet order, grouped by ability with a colored arc each). Notes and Roleplay panels now start folded. On a phone the stats sit in a Stats fold. A malformed block shows a warning naming the problem. Needs `@jgarnerdev/jeff-ui` 3.2.0 (`RadarChart`).

## [0.125.1] — 2026-11-29

### Changed

- A player guide is headed "Iggy Player Guide", in the page and the browser tab, no longer "Iggy’s guide".

## [0.125.0] — 2026-11-28

### Added

- Each campaign has a home at `/<campaign>`: a main column with one Sessions card (the next planned session with Run it, over the last one played: its cliffhanger in three lines, linked to its page for the whole recap) and Still open, beside a party rail (each PC to their player guide, the ones away last). Still open lists the TODO's Do soon items, one line each under their group (number, who, the bullet's bold headline, the rest muted), its groups in two columns when wide, with a chip per person to narrow them and parked and FYI items held behind their own chip. A line opens to the item's whole text, its wikilinks peeking. A phone stacks it all. The crest and the palette's Home go there. Data comes from `scripts/campaign-home.py` through the dev server's `/__home`.

### Changed

- `/<campaign>` is the campaign home, no longer a redirect to the timeline. The trail keeps the home.
- `/todo` opens each Do soon item's text with a bold 2–5 word headline (`— **Shaw's letter:** the rest`), which the home shows as the item's line; the current Do soon items have one.

## [0.124.0] — 2026-11-28

### Added

- On an entity page, a wikilink is a real link to its page: a plain click peeks at it in a drawer over the page (its links peek too), the peek's Open page goes there, and Ctrl or middle click opens it in a new tab. Escape, Close or going to another page shuts the peek.
- A trail under the top bar keeps the last six pages of the current campaign; clicking an earlier one cuts the trail back to it. The browser's Back works as before.

### Changed

- The Campaign tab's browser title says "Campaign tracks", not "Timeline".

## [0.123.0] — 2026-11-28

### Added

- **Ctrl+K jump** (⌘K on a Mac, or the top bar's Search button): type part of a page, campaign or entity name (aliases count), then Enter. Entities are the current campaign's plus untagged ones. Works on the runner too, not on the player guides. Built on jeff-ui 3.1.0's `CommandPalette`.
- Each entity has its own page, `/<campaign>/<kind>/<slug>` (e.g. `/curse-of-strahd/character/ireena-kolyana`), drawn by the runner's `EntityView`; its wikilinks open other entity pages. An unknown entity shows the not-found page.
- The `virtual:entity-index` plugin lists every entity's name, kind, campaign, aliases and path from `scripts/session-cards.py --entities`, and reloads on edits.

### Changed

- The app needs jeff-ui 3.1.0.

## [0.122.0] — 2026-11-28

### Added

- The runner takes its session from the URL: `/<campaign>/run/34` runs Session 34 (number or folder name); `/<campaign>/run` still runs the default (`$SESSION`, else the next planned). An unknown session shows the not-found page.
- Each player guide has its own URL, `/players/<pc>` (e.g. `/players/iggy`); the Character select changes it.

### Changed

- The timeline is at `/<campaign>/timeline`, its Campaign tab at `/<campaign>/timeline/tracks`; switching tabs goes into browser history. `/<campaign>` opens the timeline.
- The session-data plugin serves sessions on request at `/__session?session=<n>` instead of the `virtual:session-data` module. Runner walks saved in the browser carry over.

## [0.121.0] — 2026-11-28

### Added

- **The app is one routed page** (React Router 8, `app/pages/home/shell/`). Each campaign has its own URL: `/curse-of-strahd`, `/redwater`, `/northward-pilgrimage`; `/` opens the active campaign. A thin top bar carries the campaign crest, a campaign select (switching changes the URL and keeps the page), and links to the runner and the player guides.
- The runner is at `/<campaign>/run` and the player guides at `/players`, both full screen. Unknown URLs show a page listing the campaigns.

### Changed

- `/session.html` and `/player.html` are gone, with no redirects; `index.html` is the only entry.
- `TimelineView` takes its campaign from the route; its own campaign select and page links moved to the top bar.

## [0.120.0] — 2026-11-28

### Changed

- **One `TODO.md` for all open work.** `todo-dashboard.md` and `todo-worldmap.md` are folded into `TODO.md`: `## Engine` (engine work, kept by hand), then the `/todo` table-prep sections, then `## Backlog` last. The dashboard's notes moved from `tasks/dashboard/` to `tasks/` (open) and `tasks/backlog/` (backlog), so `notes-kit tasks` can check them; the season background moved to `docs/homebrew-season-background.md`. The world-map todo's open points went into the matching items (river decisions into item 67, the `/region` cluster lists into the new `tasks/backlog/region-passes.md`, the political-overlay names as item 106).
- `/todo` merges into `TODO.md` from `## Table prep` down and never touches `## Engine`; `handover-brief.py` reads its items from `TODO.md`.
- `tasks/react-migration/TODO.md` holds the migration's last open step (collaborator read access to `jeff-ui-project`).

### Removed

- `todo-brief.py`'s "TODO FILES (unchecked)" section: no topic todo files remain.

## [0.119.0] — 2026-11-28

### Changed

- **`/todo` dashboard is an index.** `todo-dashboard.md` keeps one line per item (what to do, its status, a link), and each item's detail lives in `tasks/dashboard/<slug>.md`. The season background moved to `tasks/dashboard/background.md`. Closing an item deletes its line and its notes file. Item numbers are unchanged, so `handover-brief.py` reads the dashboard as before.

## [0.118.0] — 2026-11-26

### Changed

- **jeff-ui 3.0.0** (`app/package.json`). The recap slides now open on jeff-ui's `Overlay`: the session title sits in its header, **Close** sits top right, and the slide count is in its footer. Clicking the left third of a slide goes back, and clicking anywhere else goes forward. A guide's short concentration mark is now a small `Badge` (`size="sm"`), not a restyled one.
- **Pre-commit checks app CSS** with `jeff-ui-css-check`, which fails on raw colors, `.ui-*` selectors and `:root` custom properties. The night-sky plate keeps its raw colors on lines marked `/* css-audit: allow raw-color */`.

## [0.117.0] — 2026-11-25

### Added

- **Rules on every play** in the player guides. A play's detail now opens with what it does by the rules, in our own words (casting time, range, targets, duration, save and effect, with the PC's numbers), and a `Tip: …` sentence for when to use it shows on its own line under the play, like `Upcast: …`. The two can come in either order. Iggy's Turn tab is rewritten this way, and Necrotic Shroud's extra damage is now necrotic, not radiant. The `/player-guide` command and the guide template drop the old "no spell text" rule.

## [0.116.0] — 2026-11-25

### Added

- **Favorite plays** on the player guide page. An open play has a **Favorite** toggle (☆ off, ★ on); a favorite moves first in its card (or `####` divider run), with an amber border on its tile that leaves its size alone. Kept per PC in the browser, under the play's section, group and lead, so a favorite survives the guide's lists being reordered. Strategies' whole-group tiles and the yes/no checklist can't be starred.
- **Spell levels and upcasting** on the player guide page. A spell's lead tags its level, like `(1st, concentration)` or `(cantrip)`; a card lists its spells under a **Spells** divider, one sublist per level from cantrips up (the tile keeps only the **C**), the open play says "1st level", and an `Upcast: …` sentence at the end of its detail shows on its own line. Iggy's guide tags every spell and says what each gains from a higher slot, by the 2024 rules (Vicious Mockery now 2d6, as it is at level 5).

### Changed

- **jeff-ui 2.12.1** (`app/package.json`): the selected guide tab and the current waypoint no longer turn bold, so picking one doesn't shift its neighbours.

### Removed

- **The Turn tab's yes/no checklist** on the player guide page. Turn now opens straight on its Action card; a guide no longer starts Turn with an `### Ask in this order` list, and Iggy's is gone.

## [0.115.0] — 2026-11-25

### Added

- **Player guide page** (`/player.html`, linked from the timeline header) and the **`/player-guide <PC>`** command. A player-facing guide to one PC, read on a phone at the table: **Turn** (what to do with the action, bonus action, reaction and move), **Combos** (alone and with each party member), **Strategies** (a party plan and the PC's part against flyers, casters, tanks, swarms, undead and fiends, invisible enemies and grapplers) and **Build** (paths through the next five levels). Guides live in `meta/player-guides/<PC>.md` (format and what a player provides: `_template.md`), are player-safe only, and don't repeat Roll20 (no sheet, dice, HP or spell text). Each `###` group is a card of tappable plays: tap one and its text opens inside the card, tap again to close. Turn's opening questions run as a yes/no checklist, Strategies shows one tile per enemy type, and a search box finds plays across every section. The page warns when the PC file's `level` passes the guide's. First guide: Iggy, 2024 rules.
- **Player guide Notes** (`## Notes` in a guide, jeff-ui 2.11.0's `NotePanel`). Short reminders and to-dos live out of the tabs and the search: a `### To do` group gets checkboxes remembered in the browser (per PC), any other group (`### Remember`) is a plain list, and a lead ending `(at the table)` gets a tag. On a wide screen they sit in a narrow side rail beside a centred main column; on a phone they fold into a Notes disclosure above the search. A **`## Roleplay`** section works the same way in rose panels, one per character (hooks that work with them): a left rail on a wide screen, under Notes at mid width, a Roleplay disclosure on a phone. Every side panel folds from its heading: Notes panels start open, Roleplay panels folded (jeff-ui 2.12.0's `NotePanel` `folds`). A search that finds one play opens it. The page shows no intro: text before a guide's first `##` is a note for whoever edits the file.
- **Guides kept current.** `/recap` Phase 6.5 lists what the session gives each present PC's guide, section by section and player-safe, applies what the DM picks, and restamps `guide_confirmed`. The page also warns when the PC has played two or more sessions past `guide_confirmed` (`pcs_present` on completed session records, read by `player-guide-plugin.ts`). A Player Guides section in `CLAUDE.md` names the flow.
- **Fuller Turn tab and a Currently panel.** The template's Turn now ends `### Action` with an `#### Any creature can` divider (the 2024 actions everyone has, Ready included; a `####` inside any group shows as a named divider in its card) and `### Free (no action)` beside the PC's own groups. Notes gains `### Currently`: where the party is, what's next and the open mysteries, from the latest player-facing recap slides, rewritten by `/recap` 6.5 each session.
- **Concentration marks.** A guide lead ending `(concentration)` shows a **C** badge on its tile and "concentration" in its open text; the template asks for it on every spell that needs it.

## [0.114.0] — 2026-11-25

### Changed

- **jeff-ui 2.10.0** (`app/package.json`). The runner drops its own copies of what jeff-ui now gives. The fight strip's damage box is a compact `TextInput` (`size="sm"`) in a small `DamageBox` component that keeps its own typed text, so it loses its hue border. The header's search box grows to fill the row and is focused through a `ref` (`usePanel` returns `search`), not a generated id. Hue styles use `hueStyle` (`FightBar.tsx`, `PromptBook.tsx`, `Reputation.tsx`). The recap's standings boards are a plain `Table` (name, bar, value columns) instead of a hand-made grid, so `stats.css` drops its row rules. `SceneHead.tsx`'s HP box uses `size="sm"`.

## [0.113.0] — 2026-11-25

### Added

- **Deities can carry affinity** (`deity.schema.yaml`, optional `affinity:`). A god or patron who deals with the party in person (a patron, a bargainer) keeps a per-target liking score, -10..+10, in the same shape PCs and NPCs use (`meta/affinity.md`). `/recap` can propose nudges for them; nothing breaks for deity files without the field.

## [0.112.0] — 2026-11-24

### Added

- **Scene flow** (`meta/prose-style.md` → Scene flow, `/review` Pass 7). Eleven rules for the order of a scene's beats: follow the party's route, one entrance per NPC per scene, `Time passes:` after the work it covers, urgent before calm, a visible source for every fact an NPC acts on, set-ups before what leans on them, every choice shown again in a later read-aloud, "now" triggers that work from where the party stands, each moment told once, no read-aloud run past three to five minutes without something to answer, and beats written in playing order with prep reminders in `_tasks.md`. Pass 7 checks a plan against them last; a reorder keeps ids and markers and is always the DM's call, and `_flow.md` follows it. The **While drafting** checklist gains a read-through against them.

## [0.111.0] — 2026-11-24

### Added

- **NPC stat blocks are canon once shown** (`meta/npc-stats.md`). A recurring NPC or antagonist with a custom block keeps it in a `## Stat block` section of their historian file: **Current**, **Shown at the table** (locked; changing it is a DM-called retcon) and **Changes**, stamped by the new `stats_confirmed:` field (`character.schema.yaml`). `/session` Phase 6 copies the block from the historian file, never from the last plan; `/review` Pass 1 flags a plan that changes a shown item; `/recap` Phase 5 records what was shown and restamps. `todo-brief.py` prints `--- NPC STAT BLOCKS ---` (STATS STALE / UNSTAMPED), with tests.
- **Nella backfilled:** her stat block (the S35 plan's, with what the table saw in S32–S34), and her missing Session 33 and Session 34 canon.

### Fixed

- `todo-brief.py` reads a bare `[[Name]]` in `key_npcs` (YAML parses it as a nested list), so NPC voice stamps no longer go stale by mistake.

## [0.110.0] — 2026-11-24

### Added

- **Dice buttons in beat prose** (`Dice.tsx`, `dice-roll.ts`, `PromptBook.tsx`, `SceneHead.tsx`, `Panel.tsx`). The DM's rolls in a beat, the scene's DCs row and the side panel's sections (Orientation) now get dice buttons, not only enemy stat blocks; a click shows the total beside the button. Read-aloud (Say) blocks stay plain. The parser reads a bonus in brackets with or without "save" (`CON save (+1)`, `Stealth (+8)`) and a bare `a d6`, and leaves bare DCs, passive scores and grid refs alone. Tests in `Dice.spec.tsx`.
- **`scripts/roll-check.ts`** lists the rolls in a plan the runner will button, and the lines that name a roll with no dice: `node scripts/roll-check.ts --session <NN>`. Tests in `scripts/roll-check.test.ts`.

### Changed

- **Plans write the DM's rolls with their dice** (`/session` Phase 6 → Rolls the DM makes get dice; `/review` Pass 1 → Check the dice). A roll the DM makes outside a stat block gives its bonus or dice so the runner can button it; a player's roll needs only its DC.

## [0.109.0] — 2026-11-24

### Changed

- **jeff-ui 2.9.0** (`app/package.json`): chart tooltips anchored to the hovered dot, one dot size, no fades, a bigger legend, short span labels, and a `focus` range on `Timeline` (style pass step 11, todo 103).
- **The home timeline opens on what happened lately** (`Timeline.tsx`, `_common/helpers/items.ts`; style pass step 11). With no saved view, the World chart zooms to the last 12 beats since the latest axis break, instead of fitting all history into one squashed strip. The Campaign view's session headers read `S5`, not the full session name. Tests in `items.spec.ts` and `Timeline.spec.tsx`.

## [0.108.0] — 2026-11-24

### Changed

- **The recap and the slides read cleaner** (`Recap.tsx`, `recap-data.ts`, `Slides.tsx`, `session.css`, `slides.css`, `stats.css`; style pass step 10, todo 103). The "Previously on…" card uses one type style: the lead, the TL;DR and the written recap share the body size, the lead is no longer serif (serif is for text read aloud), the TL;DR eyebrows are plain, and the heading reads `Session 34 · The Red Trail` instead of repeating "Previously on…". The recap column stays at the scene width (880px), since one type size now fills it well. Slides use the presentation density, sit in one centred column so every slide starts at the same left edge, and have one box each (the outer accent box is gone; an achievement card keeps its own). The footer label, count and Close button are sized for reading from the couch. "Worth noting" lines are larger and not bold, with each emoji in a fixed-width slot so the text lines up.

### Fixed

- **A shared new lead takes a plural verb** (`scripts/lib/stats.py`): "Halsby & Luci take the lead in natural 1s", not "takes". Test in `tests/scripts/test_stats_standings.py`.

## [0.107.0] — 2026-11-24

### Changed

- **jeff-ui 2.8.0** (`app/package.json`): a marked waypoint variant, a button-style link and a docked drawer capped at 30% of the window (style pass step 9, todo 103).
- **The header and rail are cleaner** (`RunnerHeader.tsx`, `Rail.tsx`, `Runner.tsx`, `TimelineView.tsx`, `session.css`, new `session/session-title.ts`; style pass step 9). The rail is neutral: each step shows its kind as a small coloured mark, visited steps are filled and the current one is gold. The recap scene is labelled "Recap" (was "PREV") and loose steps "Asides" (was "·"). The rail stays one row and scrolls sideways when narrow instead of wrapping. The title reads `Session 35 · The Reeve's Ledger`. The Timeline and Run session links look like buttons.

## [0.106.0] — 2026-11-24

### Changed

- **The side panel is tidier** (`Panel.tsx`, `EntityView.tsx`, `RunnerHeader.tsx`, `session.css`, new `session/field-lines.ts`; style pass step 8, todo 103). Panel rows are flush, divided list rows. A PARTY row is name, then status, then a small `race class · L5 · player` line, so nothing squashes. An entity's "Key: value | Key: value" body lines render as a field list instead of a run-on paragraph (parsed at render; the files are untouched). The "Open in VS Code" link sits on the tag row. Search results say why they matched (an alias, or a highlighted excerpt), and session files fold under one "Sessions" group. The search box placeholder is "Search the session", so it no longer truncates.

## [0.105.0] — 2026-11-24

### Changed

- **jeff-ui 2.7.0** (`app/package.json`): borderless cards, flush list rows, a link button, tabs that keep their labels, and timeline rulers that drop labels instead of overlapping them (style pass step 6, todo 103).
- **The step card is calmer** (`session.css`, `PromptBook.tsx`, `Steps.tsx`, `SceneHead.tsx`; style pass step 7). A prompt block's voice is a small label above its text, not a coloured gutter column. Watch, choice, private, intro and fight blocks share one borderless fill (tinted for a choice, a fight, or a watch item that came true), and SAY lines sit on a gold rule. The open step loses its duplicate "when …" pill (its prompt book shows the line) and its 4px gold edge (now a 2px inset). Beat chips fit the line they sit in. A scene's DCs are one quiet line, `·` between them, with no bold.

## [0.104.0] — 2026-11-24

### Changed

- **jeff-ui 2.6.0** (`app/package.json`; 2.5.0 calmed the other apps' themes and changes nothing here). The DM pages and the runner are **compact** (`data-density="compact"` on both pages' `<html>`): about 32px controls and a tighter type and spacing scale for a desk (style pass step 5, todo 103). Slides stay `comfortable` until the TV step.
- **SAY is upright** (`session.css`): the spoken quotes were still italic through their `<em>`; read-aloud text now sets `font-style: normal`, as decided (D2).

## [0.103.0] — 2026-11-23

### Changed

- **One theme, `ink`, for the DM pages and the session runner** (was `slate` and `navy`; style pass step 3, todo 103). Parchment text on a near-neutral dark ground with one gold accent.
- **Colours mean one thing each** (`app/pages/home/session/hues.ts`, `FilterBar.tsx`, `_common/helpers/tracks.ts`). Kinds, voices, layers and tracks all draw from the theme's seven muted hues (`--ui-hue-ember`, `amber`, `moss`, `verdigris`, `sky`, `plum`, `rose`): combat ember, social verdigris, stakes moss, seeds sky, fail and bosses rose, recaps plum; gold stays for decisions, forks and choices. `--ui-cat-*` is left to charts.
- **SAY reads as speech**: upright serif in full text colour behind a thin gold rule, with no tinted box (choices keep theirs).
- **Flow graphs draw social beats teal** (`meta/flow-graphs.md` legend and every graph's `social` classDef), matching the runner.

## [0.102.0] — 2026-11-23

### Changed

- **jeff-ui 2.4.0** (`app/package.json`). Fixes the Save view, Load view and Settings popovers opening off-screen, and PARTY rows in the runner's side panel squashing the name under the class (style pass, todo 103). Adds the `ink` theme and `--ui-hue-*` tokens, unused here until style pass step 3.

## [0.101.0] — 2026-11-23

### Added

- **One copy of each server and long job** (`scripts/run.ts`, config `scripts/run.json`, tests `scripts/run.test.ts`; needs Node 24). `npm --prefix app run app` (`node scripts/run.ts up app`) starts the DM pages or reuses the running server; `job transcribe|diarize|narrate -- <args>` refuses to start a second copy, naming the one running; `list` and `stop <name>` manage them. Hooks in `.claude/settings.json`: a PreToolUse hook blocks direct starts and names the `run.ts` form, and SessionEnd stops the servers that session started (`--keep` survives). Registry and logs live in `.run/` (gitignored).

### Changed

- **Breaking:** `app/package.json`'s `home` script is replaced by `app`, the one start script (`npm --prefix app run app`, or `npm run app` inside `app/`).
- **The DM pages have a fixed port, 5177** (`app/pages/home/vite.config.ts`, `strictPort`), so a second server fails instead of drifting to the next port. Docs, commands and script hints use the `run.ts` forms.

## [0.100.0] — 2026-11-23

### Added

- **Plants and payoffs** (`scripts/plant-check.py`). A plan marks a set-up with `**Plant (key):**` and its return with `**Payoff (key):**`, or keeps it for later with `**Plant (key, kept for Session N):**`. `uv run scripts/plant-check.py --session <NN>` reports unpaid plants, payoffs with no plant, payoffs before their plant, duplicate keys and malformed markers. `/session` Phase 6 writes the markers; `/review` Pass 1 runs the check.

### Changed

- **Rules fit every session** (root `CLAUDE.md`). Planning and review rules are written for sessions in general, never for one kind of episode. Music is no longer a planning concern: a cue or track is planned only when the DM asks.
- **`/review` checks.** Pass 1 checks the Closing and cue entrances; Pass 5 flags a PC who is a spectator in the big scene (`meta/player-agency.md`); Pass 6 flags an earlier image that spends the Closing's (`meta/prose-style.md`).
- **`/session`.** Contingencies cover a late player; the Closing needs a reveal. `meta/character-focus.md` covers party-wide sessions.
- **Ruff keeps the transcription scripts on py313** (`ruff.toml` → `[per-file-target-version]`), so formatting no longer writes 3.14-only `except A, B:` into code that runs on 3.13.

### Fixed

- **`flow-status.py --set`** also takes a session folder holding a `_flow.md` (its path or just its name), and runs that session's beat-order check (tests in `tests/scripts/test_flow_status.py`).

## [0.99.0] — 2026-11-23

### Changed

- **jeff-ui 2.1.0 → 2.3.0: the app's CSS is jeff-ui's.** The timeline page, the campaign picker and the session runner now build from jeff-ui's components and tokens (Text and Heading scales, Box, Row, Column, Grid, List, Badge, Card, Stat, ProgressBar, Drawer, Stage, Prose), and every remaining app stylesheet reads only `--ui-*` tokens. The charts' `_common` CSS, `view.css` and `campaign-select.css` are gone. Class names stay as spec hooks.
- **Kind and voice colors map to theme hues** (`app/pages/home/session/hues.ts`): combat red, social orange, decision gold, stake green, seed blue, fail magenta, open grey, boss `--ui-cat-8`. Flow graphs (`meta/flow-graphs.md` and every `_flow.md`) use the same hues, so a beat reads the same in the runner and the graph.
- **Session runner looks.** Visible changes to check in the browser:
  - Side panel is a jeff-ui Drawer. Rail border, gold span and the type scale follow the theme; mono is the theme's mono. "Do it" lines are mono, Say lines the serif.
  - Prompt book: voices on theme hues with a 7rem gutter; When pills are Badges.
  - Steps: marks and edges are hued Badges; the recap's Slides button sits inline; recap headings are eyebrows; roll totals are large with a tone.
  - Fight bar: tinted by its hue (combat red, boss cat-8), the mode is a solid Badge, the hurt band is warn; ready alerts are small hued Buttons; HP chips are small.
  - Beat chips are hued Buttons with a solid number Badge; card links use Link; scene bar is a Heading over a Divider; options are row buttons, wiki links inline buttons, markdown sits in Prose, token numbers are accent mono.
  - Enemies box is a hued Box with a jeff-ui HP input; the summary is large Text.
- **Recap slides.** The deck uses the navy theme and a Stage that grows its type with the screen; each slide's text is a recap-hued edge Box under an xl Heading; the foot is small.
  - Achievements, mysteries, reputation and stats are plain Cards and Boxes (no gradients). Reputation's infamy is red and a gain is a stake Badge; stats values are Stats, the best award is an accent Card, standings bars are recap-hued. Mysteries stay two columns (one on narrow screens).
  - The sky plate stays a picture; only the deck around it follows the theme.

## [0.98.1] — 2026-11-22

### Changed

- **jeff-ui 1.1.0 → 2.1.0: no outer margins on cards, folds and bars.** jeff-ui 2.0.0 drops the bottom margin from `Card` and `Disclosure` and the vertical margin from `ProgressBar`; the engine's stacks already set their own spacing, so the stats slides' `margin: 0` overrides are gone. The folds that end a block (full recap, tokens, HP log, a fight card's full block) lose a little trailing space, and achievement cards sit a little closer (the slide's gap only). 2.1.0 only adds a chart.

## [0.98.0] — 2026-11-22

### Added

- **Plans for the table: voice rules.** Party-facing description and every NPC–PC exchange go in Say blocks; every in-world clock jump gets a `**Time passes:**` line; a scene's Summary says only what the scene is for; loot is a flat, copyable fenced list with hidden or roll-gated items in their own bullet. Rules in `CLAUDE.md` and `/session` Phase 6; `/review` Pass 1 checks them.
- **Session runner: Time voice.** `- **Time passes:**` bullets get their own "Time" voice in the prompt book, so the DM says out loud that the day moved.

### Fixed

- **Session runner: one Say block per speaker.** A bare `- **Say (Dip):**` bullet now heads the quote under it, so back-to-back speeches each get their own block with the name in the gutter, and quotes that run together keep a paragraph break between them.

## [0.97.1] — 2026-11-21

### Changed

- **jeff-ui 0.12.0 → 1.1.0: named themes.** jeff-ui 1.0.0 marks its API stable and only adds components; 1.1.0 adds named themes. Both pages now pick jeff-ui's `slate` theme with `data-theme` in their HTML, and the session runner picks `navy` (slate with bluer surfaces) on `.sr-root`, so `pages/home/theme.css` and the runner's `--ui-surface` override are gone. Nothing looks different.

## [0.97.0] — 2026-11-21

### Changed

- **jeff-ui 0.11.0 → 0.12.0: the engine's look comes from jeff-ui.** jeff-ui dropped `unstyled` and `classNames`, so every widget the engine had reskinned now draws with jeff-ui's own look, tinted by `theme.css`. Engine classes stay on as `className` hooks for specs, with no CSS of their own.
  - Charts: the settings gear, the Save and Load view buttons and their panels, and the World/Campaign tabs use jeff-ui's stock look. The header buttons grow from 34px to 44px. `settingspanel.css` is gone, and so are the duplicate skins in `filterbar.css`, `savedviews.css` and `view.css`.
  - Track filter chips are hued Chips (`hue`), with a dot in their track color. The "Known by" chips are amber (`--ui-cat-4`), and the DM chip's lock is now text.
  - Track colors are jeff-ui's category palette: `--track-*` map to `--ui-cat-*` in `common.css` (world blue, party violet, character green, NPC deep green, antagonist red, faction orange, continent magenta).
  - Session runner: map rail chips are `Waypoint`s, legendary pips are `Pips`, roll tokens are `InlineButton`s, enemy rows are flush `Disclosure`s (the grid moves to `.sr-enemy-row`) and achievement popups are glow `Card`s.
  - The runner's palette is jeff-ui's: `--sr-bg`, `--sr-surface`, `--sr-raised`, `--sr-line`, `--sr-text`, `--sr-muted` and `--sr-accent` are replaced by the `--ui-*` tokens, and `.sr-root` sets its bluer `--ui-surface`. `--sr-k-*` and `--sr-v-*` stay. The runner's bare-button rule is in the `ui.elements` layer, so it no longer overrides jeff-ui buttons.
- Specs query jeff-ui state (`aria-pressed`, `aria-current`, `.ui-*` parts) instead of the old `is-on`, `is-current`, `is-visited` and `is-spent` classes.

## [0.96.1] — 2026-11-21

### Changed

- **jeff-ui 0.8.0 → 0.11.0 and its page base.** The app pins `@jgarnerdev/jeff-ui` 0.11.0 (cascade layers: the app's own CSS now always beats jeff-ui's; design tokens for motion, stacking and type, and motion stops under reduced motion) and both pages import `jeff-ui/base.css` after `tokens.css`. base.css sets the body's font, background and text color from the theme tokens and makes every element `border-box`, so the app's scattered `box-sizing: border-box` lines and `theme.css`'s body font rule are gone.
- Boxes that were sized as content-box keep their look: their widths now include padding and border (saved-views panel 266px, settings panel 290px, session runner side panel 409px, slide-over `min(450px, 92%)`, side-panel header 47px, HP input, side rail 45px, empty-runner page 42rem). Screens are pixel-identical to before. On a phone the slide-over panel no longer overflows the screen by its padding.

## [0.96.0] — 2026-11-20

- **Schema rules** (schema migration step 8, the last): `meta/entity-creation.md` and `CLAUDE.md` now say to quote every frontmatter link (`"[[Name]]"`), to run `uv run scripts/validate.py` after creating an entity, and to change a type's fields or states in its `.schema.yaml` and run `uv run scripts/gen-schema-docs.py` instead of editing the generated blocks. `data/CLAUDE.md` adds the validate step to elaboration write-back. The old rule against inline `#` comments on frontmatter scalars is gone: frontmatter is read with a YAML parser now, so trailing comments parse.
- `gen-schema-docs.py` gets a row in the `CLAUDE.md` scripts table; `validate.py`'s row lists schema violations and stale schema docs.
- Removed the migration's temporary scripts (`tasks/schema-migration/scripts/`).
- `.template-sync` lists `meta/schemas/*.schema.yaml`, so the schemas ship with the next template sync (on hold for a leak review).

## [0.95.0] — 2026-11-20

- **Generated schema docs** (schema migration step 7): new `scripts/gen-schema-docs.py` writes the **Valid State Values** table and the **Frontmatter Template** of each `meta/schemas/*.md` from its `.schema.yaml`, between `<!-- generated: ... -->` / `<!-- end generated -->` markers. Edit the schema, not those blocks; forms, body templates and notes stay hand-written. `validate.py` reports a doc whose generated blocks are stale as an error. New test `tests/scripts/test_schema_docs.py`.
- Schemas now carry the doc text: `x-states` (each state's meaning), a `description` per field (the template comment), `x-placeholder` (the template value) and `x-doc` (tags, sections, historian-only fields, per-type values for base fields). The JSON Schema validator ignores the `x-` keys.
- Templates now list fields in schema order, under MANDATORY / OPTIONAL sections that follow the schema's `required`, and write links quoted (`"[[Name]]"`). `skill.md` gains a Valid State Values section.
- Schema fixes found while generating: feat `state` widened to `available`, `banned`, `homebrew` (the states `feat.md` already listed); act gains historian fields `outcome` and `sessions_played`, and mission gains `outcome`, `outcome_detail` and `sessions_played` (both docs listed them, the schemas rejected them).

## [0.94.0] — 2026-11-20

- **Lore schema** (schema migration step 6): `meta/schemas/lore.schema.yaml`, enforced by `validate.py`, plus a new prose schema `meta/schemas/lore.md` (lore had none) and a `lore` row in `meta/types.md`. Lore frontmatter is the entity base plus `subtype` (`calendar`, `geography`, `history`, `magic`, `religion`) and `state` (`draft`, `stable`); the substance lives in the body.
- Step 6 is done: every entity type in `data/`, `historian/` and `scheduler/` now has a schema that `validate.py` enforces.

## [0.93.0] — 2026-11-20

- **Campaign type schemas** (schema migration step 6): `meta/schemas/rumor.schema.yaml`, `pc-arc.schema.yaml`, `culture.schema.yaml`, `act.schema.yaml`, `campaign.schema.yaml`, `mission.schema.yaml` and `party.schema.yaml`, enforced by `validate.py`. Each prose schema links to its YAML file. `player` gets no schema: player files are not entities and live in `meta/players/`, outside the validated folders.
- Added `on-hiatus` to mission `state`, for a mission paused along with its campaign.
- Content fixes: Curse of Strahd (campaign) and Find the Wine Wizard (mission) had `state: paused`, which neither schema lists; both are now `on-hiatus`.

## [0.92.0] — 2026-11-20

- **Reference catalog schemas** (schema migration step 6): `meta/schemas/feat.schema.yaml`, `skill.schema.yaml`, `race.schema.yaml`, `background.schema.yaml` and `class.schema.yaml`, enforced by `validate.py`. Each prose schema links to its YAML file.
- `class.md` now shows `armor_proficiencies`, `weapon_proficiencies` and `tool_proficiencies` as one-line text, which is how every class file writes them.
- Content fixes: 30 feats had `prerequisite: ""` (now `none`); seven backgrounds had `language_proficiencies: ""` (now `none`); barbarian, fighter, monk and rogue had `spellcasting_ability: null` (removed; omit it for non-casters).

## [0.91.0] — 2026-11-20

- `meta/schemas/spell.schema.yaml`: the spell schema. Mandatory: `state`, `level` (0â€“9), `school`, `casting_time`, `range`, `components` (a set of V, S, M), `duration`, `concentration`, `effect`. `spell.md` links the YAML schema. All 280 spells passed with no changes.

## [0.90.0] — 2026-11-20

- `meta/schemas/monster.schema.yaml`: the monster schema for reference stat blocks. Mandatory: `creature_type`, `challenge_rating` (a CR string, "5" or "1/2"). All 545 monsters passed with no changes.
- `creature_type` gains `celestial` (seven monsters use it), on the creature schema as well. `monster.md` and `creature.md` updated to match; `monster.md` links the YAML schema.

## [0.89.0] — 2026-11-20

- `meta/schemas/creature.schema.yaml`: the creature schema. Mandatory: `state`, `creature_type`, `challenge_rating`, `location`. `challenge_rating` must be a CR ("5", "1/2") or `TBD` / `unknown`; `affinity` uses the same `[[Name]] (n)` pattern as characters.
- `creature.md` now lists `size`, `alignment` and `breed`, already used by Bosco, Sergei Rubelgerd and Tithe, and links the YAML schema.

## [0.88.0] — 2026-11-20

- `meta/schemas/resource.schema.yaml`: the resource schema. Mandatory: `state`, `resource_type`, `rarity`, `location` (may be empty while unplaced).
- `trade_value` gains `varies` and `accessibility` gains `contested`, both already used by Whatwill. `controlled_by` may be a list of annotated links when control is split (Coffee); `consumers` takes plain notes for groups with no file. `resource.md` updated to match and links the YAML schema.

## [0.87.0] — 2026-11-20

- `meta/schemas/route.schema.yaml`: the route schema. Mandatory: `subtype`, `state`, `origin`, `destination`, `medium`. `origin`, `destination` and `controlling_faction` take a link or a placeholder (`TBD`, `unknown`). `route.md` links the YAML schema. All 14 routes passed with no changes.

## [0.86.0] — 2026-11-20

- `meta/schemas/item.schema.yaml`: the item schema, one branch per subtype. Mandatory for both: `subtype`, `state`, `item_type`, `origin`; magic items add `rarity`, `attunement`, `effect`; mundane items add `significance`.
- Magic `rarity` gains `unknown` (already used by three items); `material` and `appearance` are allowed on magic items as well. `item-magic.md` and `item-mundane.md` updated to match and link the YAML schema.

## [0.85.0] — 2026-11-20

- `meta/schemas/session.schema.yaml`: the session schema. Mandatory: `state`, `session_number`, `mission`; a `completed` session also needs `played_date`, `recap` and `in_world_end_date`. Dates are checked: `played_date` YYYY-MM-DD, `in_world_end_date` YYYY[-MM[-DD]], `in_world_end_time` HH:MM. Difficulty tiers, `depth`, `scope` and `deck_weight` are enums.
- `key_npcs` and `new_entities` accept plain notes beside links, for NPCs and things kept as narration only. `session.md` now lists `act`, `party`, the difficulty tiers, `depth`, `scope`, `in_world_end_date`, `in_world_end_time` and `table_notes`, and links the YAML schema.
- Content: removed `planned_date: null` from Sessions 11â€“14.

## [0.84.0] — 2026-11-20

- `meta/schemas/deity.schema.yaml`: the deity schema. Mandatory: `state`, `tier`, `domains`, `moral_character`, `worshippers` (may be empty), `wants`.
- `tier` gains `unknown` for deities the table has not ranked; `voice` and `voice_confirmed` are allowed for deities that speak at the table (Aashal-Groon speaks through the fox). `deity.md` updated to match and links the YAML schema.
- Content: `tier: TBD` set to `unknown` on Aedra and Sabathiel.

## [0.83.0] — 2026-11-20

- `meta/schemas/event.schema.yaml`: the event schema. Mandatory: `state`, `date`, `outcome`, `consequences`. `timeline_date` must match `YYYY[-MM[-DD]]` (optional leading minus, year-only and month-level allowed); `track` must name a known track kind.
- `awareness` gains `local` and `party`, already used by 13 events; `event.md` updated to match and links the YAML schema.
- Content: removed empty `track: ""` from four historian events (Sergei's Tale of Tidak, Strahd Walks Vallaki as Vasili van Holtz, The Burgomaster's Madness, The Vampire Spawn in the Coffin Shop); empty meant auto-fan, same as omitting it.

## [0.82.0] — 2026-11-20

### Added

- **Rule:** `meta/schemas/faction.schema.yaml` checks every faction file (schema migration step 6): the valid states, mandatory `locations` and `purpose`, and the optional fields `faction.md` lists. `allies` and `opposition` take plain notes as well as links ("No formal allies"). `purpose` gains `family`, and factions may list `members` and a `hook`.

### Changed

- The Hamlet Raiders and The Sage Enclave lose a `subtype` the faction schema never had (their `purpose` already says it). A House Tomsen motive with an unquoted colon was read as a mapping; it is now quoted.

## [0.81.0] — 2026-11-20

### Added

- **Rule:** `meta/schemas/location.schema.yaml` checks every location file (schema migration step 6). One branch per subtype (biome, building, city, dungeon, region, shop, terrain-feature, wilderness) sets its valid states, mandatory fields and enums, and rejects fields the prose schemas don't list. Place fields (`city`, `region`, `location`, `proprietor`, …) take a link or a plain note; terrain-feature `region` is a list, wilderness `region` a single value.
- Building `purpose` allows `lair`; region `biome` allows `mediterranean`; regions may carry a `hook`; cities may name a `controlling_faction`. Region and city `controlling_faction` may be a list when control is shared.
- `text-list` moves into the entity base `$defs` for every type schema to share.

### Changed

- Location files that broke the new rule: The Companion and The Watcher `state: passable` → `stable`; The Reach `biome: temperate` → `scrubland`; Calenmere `state: active` → `passable`; Klein Zand `navigability: passable` → `moderate`; six terrain features with no known region get `region: [unknown]`.
- Historian locations: Old Bonegrinder becomes `occupied` with a `city` note and its suspected resident; Black Sheep Inn `purpose: commerce` with `specialty: "Inn and tavern"`; Barovia Village Graveyard, Tser Pool Encampment and Lake Zarovich become `safe` wilderness in `[[Barovia]]` with a `terrain`, losing their stray `global_location`/`purpose`/`location`; Yester Hill loses `travel_difficulty: unknown`.

## [0.80.0] — 2026-11-20

### Added

- **Rule:** `meta/schemas/character.schema.yaml` checks every character file (schema migration step 6). Per subtype it sets the valid states and the mandatory fields (npc and antagonist: `location`, `personality`, `livelihood`; antagonist also `disposition: hostile`; pc: `player`, `race`, `class`, `level`, plus a `player/` tag), types `level`, `affinity`, `spotlight_hooks` and the session stamps, and rejects any field the schemas don't list. The prose schemas now also list `pronouns`, `level_confirmed` (pc) and `human_detail` on npcs.
- The entity base gains `campaign` (`strahd`, `homebrew`, or a link to the campaign entry).

### Changed

- `contributed_by` also allows `party`, for work the whole group made.
- Two character files used fields outside the schema: Madame Eva's disposition moves from `ambiguous` to `neutral`, and Kranken Hammershaft loses `awareness` (an event field).

## [0.79.0] — 2026-11-20

### Added

- `meta/schemas/entity.schema.yaml`, the base schema in JSON Schema form (schema migration step 6). It types the base fields, limits `importance` to critical/major/minor/background and `contributed_by` to the players plus `pending`, and checks the shape of links and historian provenance. Type schemas will include it with `allOf: [{$ref: entity.schema.yaml}]`; by itself it checks no file yet.

### Changed

- **Rule:** `validate.py` now reports a historian file (other than a session) without `source_session` or `confirmed_date` as an error, not a warning. The 43 files that lacked them were filled from their session links and that session's `played_date`, with the link echoed under `## Sources`.
- The notes-kit pin moves to `v0.5.0`, which resolves `$ref` between schema files.
- Six files used importance values outside the schema: Sessions 11–14 and The Kolyanovich Family move from `high` to `major`, Parriwimple from `supporting` to `minor`.

## [0.78.0] — 2026-11-20

### Changed

- **Setup step for collaborators:** `jeff-ui` now installs from the private package `@jgarnerdev/jeff-ui` on GitHub Packages (v0.8.0, aliased as `jeff-ui`, so imports are unchanged) instead of a git dependency. `app/.npmrc` points the scope at the registry, replacing `allow-git=root`. `npm install` needs a GitHub token with `read:packages` in your own npm config; see the README's DM pages section.
- The app is dark only: the theme file no longer resets jeff-ui's `color-scheme: dark`, so native controls and scrollbars render dark.

## [0.77.0] — 2026-11-20

### Changed

- The charting app and session runner compile with React Compiler (`app/react-compiler.ts`, in the pages' Vite config and in Vitest), so components drop `useMemo`, `useCallback` and `memo`. It also compiles jeff-ui from `node_modules`, which is served unbundled in dev (`optimizeDeps.exclude`).
- The pin moves to `jeff-ui` v0.7.0, whose components are written for React Compiler.

## [0.76.0] — 2026-11-20

### Added

- Shared formatting and lint setup from the hub starter: `.editorconfig`, `.gitattributes`, `.prettierrc.json`, `.prettierignore`, `.oxlintrc.json` (Prettier 3.10.1 and oxlint 1.94.0, pinned exact), `ruff.toml` (ruff 0.17.6 via `uvx`), and `.claude/rules/LINT.md`, which says how to avoid each lint error (a line is added after each hand fix). The pre-commit hook formats and lints staged code; oxlint and ruff errors block the commit.

### Changed

- Code reformatted with Prettier and `ruff format` (`app/`, `scripts/`, `tests/`); no behavior change.
- The session runner's keyboard handlers (`useKeys`, `Slides`) read the latest props through `useEffectEvent` instead of refs set during render.
- `usePanel` returns its `search` and `body` refs beside `PanelApi`; `Runner` passes them to `RunnerHeader` and `Panel` as their own props.
- Markdown placeholder sentinels (`markdown-tokens.ts`, `markdown.ts`) are Private Use characters instead of control characters.
- `.template-sync` ships the lint and format configs and `.claude/rules/LINT.md` to the template.

## [0.75.8] — 2026-11-20

### Changed

- The session runner's map rail chips are jeff-ui `Button`s (`unstyled`, keeping the `sr-chip` look). Closes the jeff-ui component census (`jeff-ui-project`, step 41).
- `app/components/CLAUDE.md` lists every jeff-ui widget the engine uses.

### Fixed

- The home page's "Run session" link rendered in the browser's default serif font. `pages/home/theme.css` now sets the page font to `--ui-font`.

## [0.75.7] — 2026-11-20

### Changed

- **The charts come from jeff-ui** (jeff-ui `tasks/component-census/PLAN.md`, step 37). The pin moves to `jeff-ui` v0.6.0. `timeline/Timeline.tsx` and `swimlane/Swimlane.tsx` are thin wrappers around jeff-ui's generic `Timeline` and `Swimlane`: `_common/helpers/items.ts` turns indexed events into chart items, session spans and axis breaks, `tracks.ts` builds the swimlane's lanes and each dot's color (`toneFor`, `lanesFor`, `laneFor`), and `timeScaleFor` in `axis.ts` hands the chart the calendar ticks, ruler rows and zoom reach. The engine's layout code (`timeline/helpers/layout.ts`, `swimlane/helpers/swimlane-layout.ts`), `_common/helpers/markers.ts` and `weight.ts`, `timeline/timeline.css` and the geometry constants and types are gone; `common.css` maps the engine's `--chart-*` / `--track-*` tokens onto jeff-ui's `--ui-chart-*`. Chart classes are now jeff-ui's `ui-chart-*`. Dots take their track category's color in both views (the World view used to draw them all in one color). `app/components/CLAUDE.md` describes the new layout.

## [0.75.6] — 2026-11-20

### Changed

- **Chart plumbing comes from jeff-ui** (jeff-ui `tasks/component-census/PLAN.md`, step 36). The pin moves to `jeff-ui` v0.5.0. The timeline and swimlane import their pan, zoom, wheel, viewport and marker-tooltip hooks, the density-bar and label-lane helpers, `createScale` and `clampZoom` from `jeff-ui/charts`; the engine copies under `_common/hooks/`, `_common/helpers/cluster.ts`, `timeline/helpers/labels.ts` and `lanes.ts` and `controls.css` are gone. The engine passes its own layout constants as options, and `_common/helpers/markers.ts` tells the tooltip which nodes are markers, what the meta line says and which file a click opens. The Swimlane gutter opts out of panning with `data-no-pan`. The tooltip uses jeff-ui's `--ui-*` look and no longer title-cases its meta line. `app/components/CLAUDE.md` lists `jeff-ui/charts`.

## [0.75.5] — 2026-11-19

### Changed

- **More jeff-ui widgets on the DM pages** (jeff-ui `tasks/component-census/PLAN.md`, step 30). The pin moves to `jeff-ui` v0.4.0. The campaign picker is its `Select`, the prompt book's Copy buttons are its `CopyButton` (the copied state is now `[data-copied]` instead of `.is-copied`), the runner's key hints are `Kbd`, the timeline search is `SearchInput` and the Swimlane history toggle is `Checkbox`. The stats slides use `Card` for award cards and boards, `ProgressBar` for the standings bars and `Badge` for the hall-of-fame chips. Roll tokens, legendary pips, HP chips, beat and scene chips and step heads are jeff-ui `Button`s (the inline ones `unstyled`). The engine's own classes stay on as `className`. No behavior changes.

## [0.75.4] — 2026-11-19

### Changed

- **More of the DM pages come from jeff-ui** (jeff-ui `tasks/component-census/PLAN.md`, step 16–17). The pin moves to `jeff-ui` v0.3.0, and the session runner and charts now use its `Button`, `IconButton`, `Badge`, `Card`, `Disclosure` and `EmptyState` for their buttons, tags, folds and empty messages. The engine's `sr-*` / `chart-*` classes stay on as `className`, so the look moves toward jeff-ui with the engine CSS as overrides. Small one-use helpers (the saved-view icons, the panel's search highlight and groups, the peek notes and fields, the recap meta line, the scene-header rows) become plain functions. `TimelineEmpty` is an `EmptyState`. `app/components/CLAUDE.md` lists the new widgets and notes `npm install --allow-git=all`. No behavior changes.

## [0.75.3] — 2026-11-19

### Changed

- **Docs follow the React app** (React migration Task 6, `tasks/react-migration/PLAN.md`). `app/components/CLAUDE.md` is rewritten for React: `.tsx` components and their specs, the `_common/hooks/` folder for the imperative pan, zoom and tooltip code, when a widget belongs in `jeff-ui` and how to release one (tag, then bump the pin), Testing Library, and the saved-views contract as `ChartProps` and a `ref`. The README gets a "DM pages" setup note: `npm install` in `app/` needs read access to `JGarnerDev/jeff-ui-project`. `meta/achievements.md`, `meta/recap-slides.md` and `meta/reputation.md` now point at `Achievements.tsx`, `Mysteries.tsx` and `Reputation.tsx`. No code changes.

## [0.75.2] — 2026-11-19

### Removed

- **The legacy session runner** (React migration Task 5, decision D3, `tasks/react-migration/PLAN.md`). Jeff ran a session on the React runner, so its fallback goes: `session-legacy.html`, `session/legacy-main.ts`, the old string-building runner in `session/legacy/` with its specs, and the old-versus-new checks in `session/parity/`. The React specs from 0.75.1 cover the same scenarios.

## [0.75.1] — 2026-11-18

### Changed

- **The session runner runs on React** (React migration group C, Task 5, `tasks/react-migration/PLAN.md`). `session.html` now loads `session/main.tsx`, which mounts `Runner.tsx`. Every string builder in `session/` is a `.tsx` component of the same name (`Scene`, `SceneHead`, `Steps`, `PromptBook`, `Rail`, `Panel`, `EntityView`, `Recap`, `Slides`, `Sky`/`SkyPlate`, `Stats`, `Reputation`, `Achievements`, `Mysteries`, `Dice`, `Peeks`), and their pure logic moved into sibling `.ts` files (`step-info`, `ref-index`, `recap-data`, `dice-roll`, `mystery-list`, `entity-fetch`, `deck`, `prompt-blocks`, `sky-time`, `fight-cues`, `flow-search`). Markdown renders through `<Markdown>` from parsed tokens, so the runner no longer sets HTML strings; wiki links are `<WikiLink>` and beat and scene refs are chips read from `RefContext`. Runner state is a reducer in `useRunner.ts` saved with the unchanged `store.ts`, and keys live in `useKeys.ts` in the same priority order. The slides overlay renders into `document.body` through a portal. Classes and localStorage keys are unchanged, so saved paths, HP logs and styles carry over. Nothing the DM sees should change. Run `npm install` again in `app/` after pulling; it still needs read access to `JGarnerDev/jeff-ui-project`.
- **The old runner stays reachable at `session-legacy.html`** until Jeff runs a real session on the React one (decision D3). Its code moved to `session/legacy/` and `session/legacy-main.ts`, and `session/parity/` checks the old and new renders match. All three go after that session.
- **The runner specs are rewritten as `.spec.tsx`** with Testing Library and user-event, one scenario for one: `runner`, `scene`, `panel`, `rail`, `slides`, and the leaf specs `achievements`, `dice`, `entity-view`, `mysteries`, `prompt-book`, `recap`, `refs` (now `RefChips`), `reputation`, `scene-head`, `sky`, `sky-plate`, `stats` and `steps`.

## [0.75.0] — 2026-11-18

### Changed

- **The timeline page runs on React** (React migration group B, Tasks 2–4, `tasks/react-migration/PLAN.md`). The World timeline and the Campaign swimlane are now React components (`charts/timeline/Timeline.tsx`, `charts/swimlane/Swimlane.tsx`) that render from the same layout helpers, so the charts look and behave as before. `TimelineView.tsx` and `main.tsx` replace `view.ts` and `main.ts`. The filter bar, saved views and campaign picker are rebuilt on [jeff-ui](https://github.com/JGarnerDev/jeff-ui-project) widgets (`SettingsPanel`, `Popover`, `Tabs`, `Chip`), and jeff-ui is bumped to `v0.2.0`. Each chart takes the same props (`ChartProps`), puts its own sections into the settings panel, and exposes `getState()` through a ref for saving views. Pan, wheel zoom, marker tips and resizing are hooks in `charts/_common/hooks/`. Saved views keep the same format.

### Removed

- **The imperative chart code**: `timeline.ts`, `swimlane.ts`, `view.ts`, `main.ts`, and the old `filterbar`, `controls`, `settingspanel`, `popovers`, `savedviews` and `campaign-select` widgets, with their specs. Their CSS stays and still styles the React versions. The specs are rewritten as `.spec.tsx` covering the same behaviors.

## [0.74.0] — 2026-11-18

### Added

- **React tooling in `app/`** (React migration Task 0, `tasks/react-migration/PLAN.md`). React 19, `@vitejs/plugin-react` and Testing Library are installed; `tsconfig.json` compiles JSX, and Vitest picks up `*.spec.tsx` with a shared `vitest.setup.ts`. The shared component library [jeff-ui](https://github.com/JGarnerDev/jeff-ui-project) is installed from GitHub pinned to `v0.1.0` (`app/.npmrc` sets `allow-git=root`, which npm 12 needs for git dependencies). Both pages load its tokens, with `pages/home/theme.css` mapping the engine palette onto them. Nothing visible changes yet. **Collaborators need read access to `JGarnerDev/jeff-ui-project` to run `npm install`.**

### Removed

- **The self-contained HTML timeline build** (React migration Task 1, decision D1). It was already dead: `app/pages/demo/` no longer exists, so `npm run build:timeline` failed. Removed: `app/vite.config.js`, `app/globals.d.ts`, the `build:timeline` and `dev` scripts, `vite-plugin-singlefile`, and the shell output of `scripts/timeline-data.py` (`--json-only`, `--shell`, the `TL_DATA` sentinel swap and the write to `historian/timeline/timeline.html`). The charts are served only by the dev server (`npm run home`). **Breaking for anything that called `timeline-data.py --json-only`:** the script now always prints the JSON (flags `--full` and `--root`). The data plugin and the schema-migration snapshot script are updated. Closes todo-dashboard item 55; branch `timeline-subday-binding` can now be deleted (item 54).

## [0.73.0] — 2026-11-18

### Changed

- **`scripts/validate.py` replaces `validate.ps1`.** The entity-graph check now runs in Python (`uv run scripts/validate.py [--scope all|links|frontmatter] [--quiet]`) and is built on the shared validator [notes-kit](https://github.com/JGarnerDev/notes-kit) (pinned `v0.3.0`, configured under `[tool.notes-kit]` in `pyproject.toml`). Same checks, flags, exit codes and layout; finding lines read `<path>: <text>`, and a broken link reads `broken link [[X]]`. New: two entities sharing a filename is an error, and `Tser Pool Encampment.md` is checked (the old script skipped any filename containing "pool"). Inline `aliases: [..]` lists now count as link targets. `todo-brief.py`'s graph-health line now reports a count (`count_errors()`). Docs that named `validate.ps1` point at the new script. Step 5 of the schema migration (`tasks/schema-migration/PLAN.md`).
- **Duplicate filenames resolved.** The backgrounds `Acolyte` and `Noble` are now `Acolyte (Background)` and `Noble (Background)`, so `[[Acolyte]]` and `[[Noble]]` name the monsters. `The Winery Druid` was filed twice; the npc copy is merged into `historian/characters/antagonists/The Winery Druid.md` (membership in Baba Lysaga's Druids and the Session 27 facts added; her own loyalty to Baba Lysaga stays flagged as unconfirmed).

## [0.72.3] — 2026-11-18

### Changed

- **`/sync` accepts a relative template path** (`.claude/commands/sync.md`). `template=` in `.template-sync.local` can now be relative to the project root, as well as absolute. Existing absolute paths keep working.

## [0.72.2] — 2026-11-18

### Fixed

- **Frontmatter is read as YAML** (`scripts/lib/common.py`). Every entity file's frontmatter is now valid YAML (links in frontmatter are quoted), so `get_frontmatter` reads it with PyYAML. Values stay strings and the return shape is unchanged. Fixed along the way: values containing `#` or inner quotes, values with a trailing comment, multi-line values and inline lists (`aliases: ["the crone"]`) were cut short or dropped. Frontmatter that isn't valid YAML still goes through the old line reader. Adds `pyyaml` as a direct dependency.

## [0.72.1] — 2026-11-18

### Fixed

- **Quoted links in frontmatter** (`scripts/lib/common.py`). `get_frontmatter` now reads `"[[Name]] (note)"` the same as `[[Name]] (note)`: both give `Name`. Before, quoted links came back with their brackets and note, so scripts missed them: `location-entities.py` now finds the neighbours linked that way, and timeline keywords from recent sessions are plain names. Quoted prose that starts with a link (`"[[Miguel]]'s PC. …"`) is kept whole. `session-cards.py` reads the act's `relates_to` names directly. Tests in `scripts/test_common.py`. Part of the schema migration (`tasks/schema-migration/PLAN.md`), which will quote every frontmatter link.

## [0.72.0] — 2026-11-18

### Changed

- **Serial beat ids** (`meta/flow-graphs.md` → Node ids). A planned session's beats are `S<n>_NN_SLUG`: the real session number and a two-digit position in play order across the whole session (`S35_03_TITHE_HUNTS`). Forks share a position with a capital letter (`S35_07A_ESCAPE`, `S35_07B_CHASE`); the rejoin takes the next number. Plan headings, `_flow.md` node order and positions run in one order. Renumber freely before play, never after; carried-over beats renumber into the next session. Starts with Session 35; played sessions keep their ids.
- **Act sets name sessions by slot.** Act-level session nodes are `A<slot>_SLUG` (`A2_PURSUIT`), since a slot isn't a session number once sessions split. `/session` mints the session's beats from them; `/flow` carries markers by slug through a renumber or a mint.
- **Runner step numbers come from the id** (`app/pages/home/session/steps.ts`, `refs.ts`). Steps and beat chips show the position (`7A`); older ids still number by their place in the scene.

### Added

- **Beat order check** (`scripts/lib/beat_order.py`). `flow-status.py` checks every session flow under `scheduler/sessions/`, and `prep-status.py`'s FLOW block lists TODOs, for positions out of order, duplicates, a one-option fork, a wrong session number, and plan headings that disagree with `_flow.md`. Flows with no positions are skipped.

## [0.71.0] — 2026-11-14

### Added

- **`/narrate`: scenes as audiobook takes** (`meta/narration.md`). `/narrate <scene | beat id>` rewrites one scene of a planned homebrew session for the ear and renders it as an MP3: a narrator, a cast voice per NPC, the likely path told as story and each other outcome (choices, private messages, roll bands) as a short "If instead…" aside. Mechanics come through as light spoken cues. DM-only, not canon.
- **`scripts/narrate.py`.** Renders an ear script with Chatterbox on the local GPU (isolated Python 3.12 env, first run downloads the models), caching each line so an edit re-renders only that line. `--seed` makes three candidate NPC clips with Kokoro; `--keep` makes one the NPC's clip.
- **`scripts/narrate-brief.py`.** One call for `/narrate`: plan lines to read, spine in story order, forks with line numbers, cast with `voice:` cores, take name and length.
- **`narration/cast.md`.** Committed voice cast (narrator plus NPCs). Clips, ear scripts and takes in `narration/` are gitignored.

## [0.70.0] — 2026-11-12

### Added

- **Boss introductions** (`meta/prose-style.md`). A boss gets an epic entrance read-aloud at its first close appearance: up to three short paragraphs (arrival shows power, body shows danger, bearing shows nobility or menace), shown through things the party can see rather than adjectives, ending on its first move toward a PC, with the title card and boss music on the last line. Tithe's Session 34 entrance is the first Good table example. `/session` Phase 6 → Boss blocks points to it; `/review` Pass 6 writes one when a boss has none.

## [0.69.0] — 2026-11-12

### Added

- **Card links in the runner** (`app/pages/home/session/refs.ts`, `scripts/lib/cards.py`). A handout card records where it is published in its own `<meta name="artifact-url">` tag. Wherever a plan names a card by path (`` `handouts/tithe-title-card.html` ``), the session runner shows the card's title as a link that opens the artifact in a new tab; a card with no link yet, or no such file, stays dotted. `session-cards.py` emits a `cards` list, and the runner reloads when a card file changes.
- **Cards in `prep-status.py`.** A new CARDS block lists each card in the session's `handouts/` with its link, and flags cards with no link, a card the plan names that doesn't exist, and one link on two cards. The card rule lives in `meta/loot-options/README.md` → Item cards.

### Changed

- **Runner scrollbars.** Thin scrollbars that match the dark theme; the closed side panel no longer lets the page scroll sideways, and on phones enemy rows stack and step rows wrap.

## [0.68.1] — 2026-11-12

### Changed

- **Enemy card in the fight bar** (`app/pages/home/session/scene.ts`). A chip click now opens a card under the damage box as well: the enemy's stats, its attacks as dice that roll, a boss's legendary actions and phases, and the full block folded. A second click on the chip closes it. Rolls from the card show in it and in the Enemies box's log, and its **Clear rolls** clears both.

## [0.68.0] — 2026-11-12

### Added

- **Boss chips** (`app/pages/home/session/combatants.ts`, `scene.ts`). A boss's chip in the fight bar carries its **legendary actions** as pips (a click spends one, a click on a spent one gives it back, a new round refills them) and a thin HP meter with a tick at each **phase** ("Bloodied, at 47 HP"), naming the phase once the boss is in it. Both come from the stat block: `**Legendary actions: 2 a round**` and any bold bullet label with an HP number in it.
- **Head-count cues** (`cues.ts`). `the crew (everyone but Nella and Tithe) is down to two` now lights up like any other cue: the runner counts enemies above 0 HP who have already arrived, leaving out anyone named after "but" or "except". `/session` Phase 6 → Say when things happen and `/review` Pass 1 cover it, and the boss-block conventions.

## [0.67.0] — 2026-11-12

### Added

- **Trackers drive the scene notes** (`app/pages/home/session/cues.ts`, `steps.ts`, `scene.ts`). Third and last stage of the scene-notes overhaul. While a fight runs, a **fight bar** sits pinned at the top of the notes: a round counter (kept per scene), what's due now, and the HP chips. The runner checks the plan's cues after every HP entry and every round: a round (`round 3`), an enemy's HP (`Nella drops to half (24 HP)`), or an enemy going down (`Garran Vey drops`). Watch items that have come true light up with NOW, a beat's `When:` line shows on its step row and turns to **ready**, and the bar lists them, with a jump to any step that's ready.
- **Arrivals.** An Enemies entry ending `arrives round 3` waits greyed out in the Enemies box and the bar until its round, then the bar says it arrives.
- **Fight and boss rails.** A red rail runs down the steps a fight covers, tagged where it starts and ends, and a salmon one for a boss fight. Plans mark them with `Combat starts:` / `Combat ends:` and `Boss fight starts:` / `Boss fight ends:`; unmarked, the fight runs from the first combat beat to the last. HP log entries now carry their round.
- **Plan conventions** in `/session` Phase 6 → Say when things happen, checked by `/review` Pass 1, with `arrives round N` in `meta/schemas/session.md`.

## [0.66.0] — 2026-11-12

### Added

- **Prompt-book scene notes** (`app/pages/home/session/prompt-book.ts`, `steps.ts`). Each beat's prose shows as one block per bullet, in plan order, with its voice in a gutter: **You** (for the DM), **Say** (read-aloud and spoken lines, in a serif italic), **Do** (tokens, music, title cards, in mono), **Watch** (`When …`, `If …`), **Choice**, **Private** (with Copy) and **Introduce**. The voice comes from each bullet's bold label or its shape; `/session` Phase 6 → Labels set the voice says how to write for it. A quoted line inside any note gets the read-aloud face too. Second stage of the scene-notes overhaul.
- **Links to beats and scenes** (`refs.ts`, `peeks.ts`). A backticked beat id becomes a violet chip numbered by step, and "Scene N" a gold one. A click opens the beat or scene in the side panel without moving the walk, with **Jump here** to move. An id that matches no beat stays plain with a dotted underline, so typos show.
- **HP strip.** Once the Enemies box scrolls away, a strip of HP chips floats at the top of the notes, colored by how hurt each enemy is. A click on a chip opens a damage box right there, logged like any other entry.

### Changed

- **Search moves to the header, and the side panel adapts** (`panel.ts`, `runner.ts`). Search (`/`) now also finds beats, scenes and plan sections, and Enter opens the top result. People, beats, scenes, mysteries and plan sections share one Back stack. On a wide window the panel docks; on a narrow one it folds to a thin rail and slides over the notes when something opens. The pin button or `\` docks or hides it whatever the width, and the choice is kept. Home is shorter: the roster, established facts, mysteries and plan sections fold under More.

## [0.65.0] — 2026-11-12

### Added

- **HP log in the session runner** (`app/pages/home/session/hp-log.ts`, `scene-head.ts`, `scene.ts`, `runner.ts`, `store.ts`). Every enemy HP entry is logged with the time, the enemy, what was typed and before → after, in an **HP log** under each scene's Enemies box. Each entry has an Undo, offered while nothing newer has touched that enemy, so undo walks one enemy's history back in order. The log survives a reload and no reset clears it, which brings the runner in line with root `CLAUDE.md` → Enemy HP. First stage of the scene-notes overhaul.

### Changed

- **Reset HP and Restart can be undone.** Both are log entries holding the values they wiped. An **Undo reset** button appears by Reset HP, and Restart's numbers come back from the log of any scene they touched.

## [0.64.0] — 2026-11-12

### Added

- **Cards are artifacts too** (root `CLAUDE.md` → Working Rules; `meta/loot-options/README.md` → Item cards). Every handout card (item cards, title cards, any HTML page for the table) is written as a repo file and published as an artifact in the same turn, and edits republish to the same URL. A card built before its session is planned sits beside the item file and moves to that session's `handouts/` later.

### Changed

- **Non-owner commits go through a PR.** The Git working rule now sends anyone but the repo owner to a branch and `gh pr create` into `master`; a repo ruleset blocks their direct pushes, and the owner approves merges. The owner still commits straight to `master`.

## [0.63.0] — 2026-11-11

### Added

- **DM rotation and `/handover`.** Handing a world to a new DM is now its own flow, separate from a season swap (`/transition`): set the new `dm:` (or a new campaign file, the old one `on-hiatus`), step the incoming DM's PC out, choose which DM-only truths pass on or are held back, re-own the dashboard, and write the incoming DM a one-page `scheduler/campaign/_handover.md`. Rules in `meta/dm-rotation.md`; root `CLAUDE.md` → DM Rotation. `/transition` hands off to it when a world's next DM differs.
- **`scripts/handover-brief.py`** gathers the handover's sources: campaign and DM, campaign-file sections, PCs not active, trackers, the mysteries answer key (held-back entries marked), PC arcs, open threads, and dashboard items naming the outgoing DM (`tests/scripts/test_handover_brief.py`).
- **PC state `away`** (`meta/schemas/character-pc.md`): out of the story for a stretch and returning, usually while their player DMs. Briefs and spotlight skip the PC; the PC ARCS block lists its arc as paused.
- **The DM in the briefs.** The session-start orientation and `session-brief.py` print `DM: <name> (<campaign>)` from the active campaign's `dm:` (new `get_active_campaign` in `scripts/lib/common.py`), now documented in `meta/schemas/campaign.md` as the only record of who the DM is.

### Changed

- Role wording: `meta/worldbuilding-approach.md` and `maps/battlemaps/CLAUDE.md` say "the DM" instead of naming Kellan or Jeff. `/todo` flags a dashboard whose Scope line still names the previous DM.

### Fixed

- `scripts/gen-tiles.py` finds `maps/world/` from its own location instead of a hardcoded path under `C:\Users\Jeff`, so it runs on any machine.

## [0.62.0] — 2026-11-11

### Added

- **Working Rules** in root `CLAUDE.md`: commit only on go-ahead and straight to `master`; one question per message when the DM must answer (overrides any "batch" wording in command files); hidden rolls through `scripts/roll.py`; reference docs as repo files; lean working docs; reliability flags. Moved from Jeff's local Claude memory so the next DM's Claude has them.
- **Know who you're working with** (root `CLAUDE.md`): read the person's `meta/players/<name>.md` → `## Working with` section, and keep DM-only material from a player who isn't the active DM. `player-template.md` gains that section; Jeff's is filled, Ben's is todo 98.
- Roll20 character sheets ingest without a confirm diff (`/pc-backstory` → Character Sheets); renders are layout references only (`maps/battlemaps/CLAUDE.md`); blank questionnaire answers stay deliberately vague (`/entity-questionnaire`); unclear transcript stats get best guesses (`meta/stats.md`); the pitch log is never backfilled (`/pitch`).

### Changed

- Root `CLAUDE.md` Roles: Kellan DMs Strahd; the homebrew DM rotates (Jeff for Redwater, Ben next), read from the active campaign file's `dm:` field.

## [0.61.0] — 2026-11-11

### Changed

- **Mysteries slide renamed Mysteries & Loose Ends.** New decks write `## Mysteries & Loose Ends`; the slide also carries loose ends the party knows are hanging, not only questions. The runner still reads an older deck's `## Mysteries` (`app/pages/home/session/mysteries.ts`, `meta/recap-slides.md`, `/recap`, `scheduler/campaign/_mysteries.md`). Session 33's deck renamed.

## [0.60.0] — 2026-11-11

### Added

- **PC arcs.** Each PC can have a provisional direction in `scheduler/arcs/{PC} PC Arc.md`: a plain-language logline, growth and fall, the one or two `spotlight_hooks:` to seed next, a pointer to what the player wants, a someday line, and a log of shifts. DM-facing, no campaign tag, so both seasons share them. New type `pc-arc` (`meta/schemas/pc-arc.md`, `meta/types.md`, `meta/tags.md`, graph colors), rules in `meta/pc-arcs.md`, root `CLAUDE.md` → PC Arcs. Always written "PC arc", since "arc" already means four other things.
- **PC ARCS block** in `scripts/spotlight-balance.py`, so it shows in `session-brief.py` and `todo-brief.py`: each PC's `arc_checked` stamp and next-step hooks with their status, flagging a stale stamp, a next-step hook already paid or not found, and a PC with no PC arc (`tests/scripts/test_pc_arcs.py`).

### Changed

- `/session` reaches for the overdue PC's next-step hooks first, and aims `Choice (<PC>):` at that PC's growth or fall (`meta/player-agency.md`).
- `/review` Pass 5 notes a present PC whose PC arc nothing in the plan touches. A note, never a block.
- `/recap` proposes numbered PC arc shifts after the voice step, and restamps `arc_checked` on every active PC arc each session, both campaigns.
- `/todo` translates the `PC ARC:` flags; `meta/character-focus.md` and `scheduler/CLAUDE.md` point at the new layer (PC arcs never move to `historian/`).

## [0.59.0] — 2026-11-11

### Added

- **Enemy dice rollers.** In the session runner's enemy rows and stat blocks, to-hit bonuses ("+4 to hit", "beak +6, 1d8+4"), damage dice ("1d6+2", Sneak Attack's "+2d6"), skills and abilities ("Perception +5", "WIS +3") and save notes ("(it has +3)") are click-to-roll. Shift rolls with advantage (a crit on damage), Alt with disadvantage. Results land in a roll log under the Enemies heading with the dice shown; natural 20s and 1s are colored; **Clear rolls** empties it. Rolling never opens the stat block (`app/pages/home/session/dice.ts`, `scene.ts`, `scene-head.ts`, `session.css`).

## [0.58.0] — 2026-11-11

### Added

- **Carried-over enemy HP.** A plan's stat line can write known HP as `HP 10/27` (current/max) when a fight spans sessions. The runner starts that enemy at 10, and **Reset HP** returns it to 10, not full (`app/pages/home/session/combatants.ts`, `scene-head.ts`, `scene.ts`). Session 34's Tally-man, Brask and Ilsa Hask carry their session 33 damage.
- **Enemy HP rule** (`CLAUDE.md` → Enemy HP): HP is noted the moment it is given, somewhere a misclick can't erase; in chat, mid-session damage gets a running tally per enemy.

## [0.57.0] — 2026-11-11

### Added

- **Sky slide: time since last session.** A short line above the date card says how much in-world time passed since the previous dated homebrew session ended ("2 days, 14 hours since last session"), in hours, days, months or years. Hidden when there is no earlier session (`app/pages/home/session/sky.ts`, `sky-words.ts`, `sky.css`; `meta/recap-slides.md`).

### Changed

- **Closing slide renamed Heading → Next.** The last slide of a recap deck is now `## Next` (`meta/recap-slides.md`, `/recap`, `meta/stats.md`). Sessions 32 and 33 decks updated.

## [0.56.0] — 2026-11-10

### Added

- **Enemy HP tracker in the session runner.** Each enemy row in a scene's Enemies box carries a current/max HP box: type `12` or `-12` for damage, `+5` to heal, `=40` to set, Enter applies. At 0 the row dims and strikes through. HP is kept per enemy entry (two Thugs track separately), survives a page reload, and clears on **Reset HP** or **Restart** (`app/pages/home/session/combatants.ts`, `scene.ts`, `store.ts`).
- **Difficulty: area damage per body, and round 0** (`meta/difficulty.md` → Axis 2). Party damage now counts each area spell against every enemy it reaches in the plan's own positions, and takes the party's opener (readied actions, surprise, a planned set piece) off monster HP before RTC. A fight meant to sting wants RTC 3+ *after* round 0. Levers for a short RTC are listed. Party Profile's power level is filled: plays above the sheet. `/session`'s encounter step points at both.

### Fixed

- **Runner enemy rows showed only the first attack.** The compact row now lists every attack line in the stat block: each weapon, Multiattack, dice features (Sneak Attack, Marked Quarry), save spells (Sacred Flame) and reactions (Parry). `StatBlock.attack` became `attacks: string[]`, plus `hp`.

## [0.55.0] — 2026-11-08

### Added

- **Mysteries slide on every recap deck** (`meta/recap-slides.md` → Mysteries slide). Eight ranked, party-safe questions about the world, the NPCs and the mission, right after Where you stand. It always shows, like the sky slide. The list carries forward deck to deck: answered questions drop off, new ones join, and questions past eight wait in reserve (the runner shows the top eight). The runner draws them as a numbered two-column grid of cards (`app/pages/home/session/mysteries.ts`).
- **Mystery answer key** (`scheduler/campaign/_mysteries.md`), a DM-only campaign tracker: one `###` answer per question, tagged Canon, Planned or Open. `session-cards.py` emits it as `mysteries`, and the runner sidebar shows a **Mysteries** group whose answers are searchable ("myst…" lists them all). `/recap` Phase 8 keeps it in step with the slide.
- **Cute shorthand** tell in `meta/prose-style.md`, and slide Voice rule 5, **Say what happened**: recaps state who did what and what came of it, not a quirky stand-in ("saved the hearth with a paper airplane").

### Changed

- **Deck weight: choices.** Only a choice that changes where the story goes (a new destination or goal, an ally or enemy made or lost) makes a deck medium. Choices about how the party does something stay light.
- Session 32's deck rebuilt as a light deck (Title, Last time…, Where you stand, Mysteries, Heading); `deck_weight: light` set.

## [0.54.0] — 2026-11-08

### Added

- **Deck weight for recap decks** (`meta/recap-slides.md` → Deck weight). Each homebrew deck is `light`, `medium` or `heavy`, sized by how much the session changed the story: heavy for a mission resolved, an act advanced, a death or a critical reveal; medium for a choice with consequences, a level-up, a lasting condition, a canon-changing event or an `arc`-weight beat; light otherwise. `/recap` Phase 8 proposes the weight with its signals; the DM confirms or overrides. Stored as `deck_weight:` on the session record (missing = heavy).
- **Orientation-first slide order.** Every deck opens Title → Sky → **Last time…** → **Where you stand** (story position + whereabouts) and closes on **Heading** (what the party means to do next), replacing "Previously on…" / "Next time…". Scenes, Choices, The party and a heavy-only **What changed** slide fit a per-weight budget (light 4–5, medium 5–7, heavy 7–10). No fact on two slides. Act and mission names pass the names check.
- `scripts/lib/stats.py` returns `notable` (personal bests over a real earlier mark, new season leaders) and `firstOfSeason`; `session-cards.py` adds `deckWeight` per previous session.

### Changed

- **Generated slides show only on change.** Reputation shows only PCs who gained or tiered up, and no slide when nobody did. Stats show the full honors + standings only on a heavy deck or a season opener; otherwise one compact **Worth noting** slide, or none. The sky slide always shows. Older decks (no `deck_weight:`) render as before.

## [0.53.0] — 2026-11-08

### Added

- **Aethryn calendar (canon).** Miguel's timekeeping system, built on Paul's Whatwill/Astra lore and ratified by Jeff: a 24-hour day and 360-day year counted from the Astra impact (year 0, present **6743**); Showerings (about weekly, heralded by a Kerning) and Crawls (months ended by a major landing) that are recorded, never forecast; two suns whose 18-day swing shrinks true night from 12 hours to none; Fida, the moon the impact broke (29.5-day phases, flavour only); Astra on a thousand-year slingshot orbit, the Seventh Glistening due in 7000. Canon in `data/lore/calendar.md`; machine values in `meta/calendar-homebrew.md` (12 positional 30-day blocks, I–XII, no weekdays).
- **The Sky Clock** (`scheduler/campaign/_sky-clock.md`), a campaign tracker holding the running date, the Crawl tally, the next Kerning (rolled `1d6+4`) and a per-session log. `/transcript`, `/recap` and `/session` follow its `## Engine` section; no command edits.
- **`scripts/sky.py`** (maths in `scripts/lib/sky.py`): a date's day of year, sun phase, hours of true dark, Fida's phase, Astra's place, and with `--crawl-start` the day of the Crawl; `--days n` lists the coming nights.
- **Sky slide in the recap deck**, right after the Title (homebrew only): an old ring plate with Aethryn at the centre and each body where it stood when the session ended (the gold sun's angle is the hour, the red sun trails by the phase, Fida opposite at full, Astra on its ellipse, a dial on the day of the year), in a small card with the year, years since the last Glistening, Crawl, hour, tonight's dark, Fida's phase in Earth moon terms, and Astra's return (likened to a comet). The slide has no headline, so the plate takes the whole screen; the new `Slide.bare` flag drops the headline for any generated slide. The rings ink in and the bodies sweep from last session's sky. `app/pages/home/session/sky.ts`, `sky-plate.ts`, `sky-geometry.ts`, `sky-words.ts`; `session-cards.py` adds `sky` per previous session.
- **Optional `in_world_end_time: "HH:MM"`** on homebrew sessions, set by `/recap`; the sky slide draws that hour.
- **`historian/resources/`** now holds canon resources (Whatwill first).
- **`scripts/roll.py`** (shipped in 9470d9b, unbumped until now): hidden DM dice rolls, `NdM±K`, `adv`/`dis`, labels. The Citadel and Sky Clocks use it.

### Changed

- **Retcon: Aethryn's year count.** The present is **6743** counted from the Astra impact, replacing **1487** with the impact at −5256. The Astra Collision is year `0`, the Dawn of Whatwill year `1`, and the Ashford events and Sessions 29–32 now carry real days (`6743-05-20` / `-21`) instead of year-only `1487`. Don't plan from the old count.
- **Canonized:** `The Astra Collision` (→ `historian/events/`, now also broke the moon), `Astra` (→ `historian/locations/regions/`, slingshot orbit added) and `Whatwill` (→ `historian/resources/`). Whatwill's vocabulary wins: Showering = the weekly strike, Crawl = the month, Opticon = a new Islift.
- `meta/events.md`: deep-time events date from the impact epoch (`6743 − N` years ago).

### Removed

- `data/lore/calendar-proposal.md` (its Keening/decadal-Showering vocabulary, named weekdays and months, and the suns Aurel/Veska and moons Maru/Lethe/Ossin are overruled). Its fallibility hooks and cultural lenses were kept as a spitball.

## [0.52.0] — 2026-11-03

### Added

- **Reputation: known-for lines.** Each PC can carry one line per track, ten words at most, on what they're known for (`- known · fame: …` in `historian/sessions/_reputation.md`). The latest one carries forward. The recap slide shows it under the PC's scores, and `/recap` proposes rewrites (`K1.`) alongside new deeds. `reputation-standings.py` prints it and warns over ten words; `--json` gains `known` per PC. Backfilled for Dip, Halsby, Luci and Iggy.

### Changed

- **Reputation slide layout:** PC cards now sit two to a row, with the name on the left and each track's score stacked over its known-for line, so a full party fits on one screen without scrolling.

## [0.51.0] — 2026-11-03

### Added

- **Reputation: scored fame and infamy (homebrew).** Each PC has two up-only tracks, fame and infamy, built from DM-approved **deeds**: `size base × level² × multipliers` (named foe, witnesses, style, underdog). The numbers are big and odd on purpose, climbing past a million by level 20. Each PC has a world score plus local scores that roll up through `global_location:` (½ per step). There are 10 named tiers per track (Unknown → Legendary, Unremarked → Infamous), and party fame is the roster average. Rules and catalog: `meta/reputation.md`. Ledger: `historian/sessions/_reputation.md`.
- **Reputation slide in the recap deck**, between the achievement and stats slides: party fame, each PC's scores, tiers and gains, last session's top three deeds, and a banner on a tier-up. `app/pages/home/session/reputation.ts`.
- **DM-only tier rewards.** The tracker `scheduler/campaign/_reputation.md` holds a reward kind per tier (world and local, fame and infamy), the rewards given (`unspent`/`spent`) and current tiers. Its `## Engine` section has `/transcript` mine deed candidates and `/session` surface unspent rewards.
- **`scripts/reputation-standings.py`** (logic in `scripts/lib/reputation.py`): one session's scores, gains, top deeds, world and local tier crossings, and warnings (points that don't match the formula, unknown scope, non-homebrew sessions). `--json`. Tests in `tests/scripts/test_reputation.py`.

### Changed

- **`/recap` Fame step** is now a **Reputation** step in homebrew: up to 3 deeds per PC (`F1.` fame, `I1.` infamy) with the points worked out, written to the ledger on approval, and a reward proposed for each tier crossing. Strahd keeps the prose-only fame beat.
- Backfilled Sessions 29–31: six deeds. Dip and Halsby reach *Noticed*.

## [0.50.0] — 2026-10-27

### Added

- **`/transcript` resolves before it asks.** Before marking an item `(??)`, Phase 3 now checks the session plan (the beat, its `Private (<PC>):` outcome bands, its roster and rules), the previous session's historian record, and the files and trackers of the PCs in the moment, and writes the best reading as `(?)` with its source. What was said at the table outranks the plan: a divergence is recorded, not asked about, unless it has a mechanical knock-on (a long rest the later fights weren't sized for). Prompted by Session 31, where four of nine DM questions were answerable from files the engine already had.
- **Recap slides: tall slides auto-scroll.** A slide taller than the screen (the standings, a long achievements list) now creeps down, holds at the bottom, glides back to the top and repeats while it is on screen. The mouse wheel scrolls it from anywhere on the slide; the loop picks up again three seconds after a manual scroll, and holds while the pointer is on anything with a tooltip (the hall-of-fame chips). Off under reduced motion. The scrollbar is now a faint hint. `stepScroll` in `app/pages/home/session/slides.ts`.

## [0.49.0] — 2026-10-27

### Added

- **Timeline: the party's lived time, one ruler row per world.** Both views now run on the party's own lived time instead of one shared year axis, which had put Strahd (Barovian 735) and Aethryn (1487) about 750 meaningless years apart. Each world draws its own ruler row in its own calendar across the full width, so any moment reads in either world's dates (Barovia's November 735 sits over Aethryn's December 1486). The worlds are synced at the crossings: the first campaign played is the reference, and at each swap the new world's first session lands the day after the last session in the world just left. One sync per world, since a day passes at the same rate in both. The selected world (World view) or the active one (Campaign view) takes the row nearest the axis. The other rows are labels in their own colour, named by a legend under the World view and in the Campaign view's gutter. Every stretch on a multi-world axis says its year, and labels that would overlap are dropped. New module: `app/components/charts/_common/helpers/segments.ts`.
- **Timeline: dead stretches are squeezed into a labelled break**, in both views. A stretch counts as dead when it is at least 10 years long and at least half of what is left of the span. Aethryn's 6,742 years between the Dawn of Whatwill and Ashford become one "6,742 years" marker. The 14-month lull in Strahd stays as it is. Session bands stop at a break instead of reaching across it.
- **Per-world calendars.** `meta/calendar-<slug>.md` overrides the shared calendar for one campaign (`get_calendar(root, campaign)`). `timeline-data.py` sends it as `campaigns[].calendar`. Contract: `meta/calendar-template.md` → One calendar per world.
- `timeline-data.py` session beats carry `sessionNumber` (play order, which the sync reads).

### Fixed

- **Negative (pre-epoch) years crashed the timeline scripts.** `timeline-data.py` and the date helpers in `scripts/lib/common.py` split dates on `-`, so `-5256` broke apart. A shared `split_date` helper now reads a leading minus as part of the year, as the date contract always allowed.

## [0.48.0] — 2026-10-27

### Added

- **Private moments, ready to send.** A plan now writes the message for anything one player gets privately (a secret roll, a vision, a whisper, a note) as a `- **Private (<PC>):**` block: the trigger, then one nested bullet per outcome (`**Ask:**`, each roll band, each choice), and each outcome is a complete message that stands on its own. The session runner shows the block at the top of the open step, with a Copy button on each outcome that copies clean text (names for links, no markdown). Rules: `/session` Phase 6 → Private; `/review` Pass 2 fills in missing ones and Pass 6 checks their prose; `meta/prose-style.md` has the register. Session 31's `S2_DIP` is the first one.

### Fixed

- **Session runner: "Cut to" no longer jumps past the beat the arrow points at.** The scene cut was offered first (Enter, →, Space) whenever a card's arrows left its scene, even when the arrow ran back into an earlier scene or straight into the scene being cut to. In Session 31 that skipped chase stage 4 (`S2_APPROACH`) after the fork fight and landed on the optional scouting beat. The cut now appears only when the arrows would really skip that scene; Session 29's parallel-scene cut (Halsby's intro) still works.

## [0.47.0] — 2026-10-26

### Added

- **Voice-reference splits for shared microphones.** `diarize-track.py --refs "<sessions>"` matches each line on a shared track to voiceprints from the players' own solo tracks in earlier sessions, instead of clustering and then guessing names from DM name-calls. Handles come from those sessions' `speakers.tsv`; `--handles` overrides. Short lines are estimated from a padded short crop plus nearby confident lines, and marked as estimates. Clustering stays the default when `--refs` is not given.
- **`scripts/diarize-bench.py`.** Mixes solo tracks into a fake shared mic with a known answer and scores a split method on it. Against today's clustering: session 29 mix, 84% to 96% right, confident-wrong 9% to 1%; session 28 mix (held out), 28% to 96% right, confident-wrong 72% to 0.2%.
- **Answer keys.** `diarize-track.py --export-key N` cuts clips for the DM to tag by ear into `label-key.tsv`, which is committed (new `.gitignore` exception); every later run scores itself against the tags. Session 30's key is cut and waiting (todo item 84).

### Changed

- `diarize-track.py` result line `inherited:` is now `estimated:`. The sidecar format is unchanged, so `transcribe.py` needs nothing.

## [0.46.0] — 2026-10-26

### Added

- **`/review` Pass 6, Prose.** Every read-aloud box, NPC line, `Introduce:` block, Kit line and the Closing is read against `meta/prose-style.md`. Findings give the node, the quoted text, the tell and a full rewrite. Lines quoted from the table are never rewritten. A DM's name and date marks a decision, not wording, so the prose around it can be rewritten; only wording the plan marks as locked is protected.
- **The prose guide is loaded where prose is written:** `/session` Phase 6, `/recap` (record, entities, slides, blurb), `/transcript` Phase 6 (Drive notes) and `/pitch` Phase 3, each running the guide's new **While drafting** checklist before showing or saving.

### Changed

- **`meta/prose-style.md` is complete:** the source skill's plainer-word swaps and before/after examples are back, with fantasy examples added (one from Session 31), plus the While drafting checklist and the Review findings format.

## [0.45.0] — 2026-10-26

### Added

- **Prose style guide.** `meta/prose-style.md` sets an anti-slop pass for all generated prose, adapted from the MIT `anti-slop` skill in elithrar/dotfiles: the AI-tell catalog, fiction and fantasy tells (stock body language, "the weight of", adjective stacks, ominous one-line endings, default fantasy names), what to keep, register by audience (read-aloud, plans, historian, player notes, lore) and five questions to ask before cutting a phrase. Root `CLAUDE.md` says to read it once per task when writing prose. The example-passages section is empty until the group fills it (todo item 83).

## [0.44.0] — 2026-10-25

### Added

- **Campaign trackers.** A `scheduler/campaign/_*.md` file with an `(as of: Session NN)` header and an `## Engine` section is now read by `/transcript` (mines what the section names into a new `## Trackers` inbox section), `/recap` (Phase 2 question 12, then applies and restamps in Phase 6, every homebrew recap) and `/session` (states each tracker in the orientation and surfaces at most one ready idea). The first is `_citadel-clock.md`: Odibli's casts in Aethryn, a hidden d6 per leveled spell, three sensed casts bring a teardown attempt, plus an ideas sheet keyed to the results. Rules: `scheduler/CLAUDE.md` → Campaign Trackers.

### Changed

- **The Shadowless Spear slows the fade instead of stopping it** (not yet delivered): each dark-moon mourning rite now holds the fade off twice as long, so the rite stays the Nightveil's hook in Halsby.

## [0.43.0] — 2026-10-25

### Changed

- **Retcon: Odibli's backstory and the Citadel.** Miguel's 2026-10-25 handout answers and Citadel doc replace the 2026-10-04 layer. Odibli is a copy, an agent the original made for the Astra/Glistening experiment, who escaped by accident. The mist took him by bad luck. He does **not** know he is a copy, which overrides his Session 29 table line. The forty years at a desk were the original's. The Session 10 shadow was a failed attempt to shut him down remotely. The Citadel is now a research lab in Aethryn, not a vault for cursed texts. Retired: Strahd as the calling voice, the "endings" written into copies, the Tome of Strahd fragment, and Strahd listening in on the hearth. Kept: the Aethryn casting rule (odds are the DM's) and the fireplace, now a way for gnomes to talk to each other. Don't plan from the old layer.
- **Citadel cast named, files renamed:** `The Citadel Assistant` → Berle Kempwick, `The Citadel Colleague` → Elspeth Moorlin (she now knows everything), `The Master of the Citadel` → Wendrick Schulden. Old names are kept as aliases, so old links still resolve.

## [0.42.0] — 2026-10-21

### Changed

- **The session runner is scene-first.** One page per scene instead of one card per beat. The top of the page says what the scene is doing (summary), where, who's here, the DCs, and the enemies as compact rows (AC, HP, speed, CR, main attack) that expand to the full stat block from `## Combatants`. Under that, the beats are a step list: done steps greyed with a tick, the current step open, upcoming steps on one line, and fork buttons under the step that branches. Keys are unchanged.
- **Hidden at the table:** planning history (`(Jeff, <date>)`, `Engine, …; committed …`, `Draft (engine, …)`), node ids and kind tags. The rail shows step numbers, and steps carry only ◆ choice / ⚔ combat / ★ payoff marks. Token cues move behind one **Tokens** toggle per scene. Read-aloud text in a scene's setup stays open; the rest of the setup folds under "Scene notes".
- **Scene header in plans.** `/session` Phase 6 and `meta/schemas/session.md` open every `### Scene` with `Summary` · `Where` · `Cast` · `Enemies` · `DCs` · `Tactics` (combat) · `Time` · `Trigger` bullets, and planning history goes in the Engine notes, not in scene prose. `/review` Pass 1 checks the header. Plans without one still render: the runner falls back on Trigger, Location and NPCs present, and pulls DCs out of the prose.
- Session 31's six scenes have headers backfilled.

### Removed

- `app/pages/home/session/card.ts` (replaced by `scene.ts`, `scene-head.ts`, `steps.ts`, with the pure `scene-header.ts`, `combatants.ts`, `provenance.ts`). `session-cards.py`'s output is unchanged.

## [0.41.0] — 2026-10-21

### Added

- **Achievement tallies.** A `## Tallies` section in `historian/sessions/_achievements.md` counts a PC's quirky repeated habits (fireplaces examined, fires made worse). Tallies stay hidden until one reaches 3, 5, 10 or 20, which unlocks a card; higher tiers repeat the title with a numeral. `/recap` proposes increments as `T1.` items for DM approval. The parser skips the section (test added).

### Changed

- **`meta/achievements.md` has a real bar** (DM feedback on Session 30's first draft, which was cut from fourteen cards to one). There are two ways to earn a card: a big, visible result from a deliberate action, or a tally threshold. Cut if minor, just a good roll, a mystery beat that happened *to* the scene, routine, a fizzle, too contextual, or a reaction. Voice rules add "say it literally first" and "vary the sentence shape". Expect zero or one card per PC.
- **`/recap`** and **`/transcript`** apply the bar before drafting, and `/transcript` collects habits for tallies.

## [0.40.0] — 2026-10-20

### Added

- **Achievements (`meta/achievements.md`).** Homebrew recap decks gain one slide per PC, titled with the PC's name: short, snarky "New achievement!" cards for in-fiction deeds, addressed to the PC as "you". No reward line, no perks, never padded; a PC with nothing good gets no slide. Running jokes come from each PC's history, and a repeated title (`Gravity's Favorite II`) shows as "earned again ×2".
- **One ledger, `historian/sessions/_achievements.md`**, parsed by `scripts/lib/achievements.py` (tests in `tests/scripts/test_achievements.py`). History starts at Session 30; no backfill.
- **Achievement slides in the runner** (`app/pages/home/session/achievements.ts`), slotted after "The party" and before the stats slides.

### Changed

- **`/transcript`** ledgers achievement candidates per PC, and the inbox note gains `## Achievement candidates`.
- **`/recap`** asks about achievements in Phase 2 (question 11), drafts them as `A1.` items after fame in Phase 5, and writes the ledger on approval.
- **`meta/recap-slides.md`** places the achievement slides and exempts them from the third-person voice rule.
- **`session-cards.py`** adds `achievements` to each `previously[]` entry (additive; null when unledgered).

## [0.39.0] — 2026-10-20

### Added

- **Introductions in session plans.** Where a character first appears to the party, the node carries an `- **Introduce:** <Name>, <role>` bullet with **Look**, **Sound** and **Impression** sub-bullets. Combatants lead with their label. Once per character; a deliberate silhouette gets none.
- **Token cues in session plans.** A `- **Tokens:**` bullet on every node where someone with a token arrives, leaves or changes map: which map, who goes on and roughly where, who comes off.
- **The session runner shows both on the card**, above the branch buttons, so the DM reads them at the moment they're needed instead of opening the scene notes. Parsed from the node's prose by `extractCallouts` in `app/pages/home/session/markdown.ts`; no change to `session-cards.py` output.

### Changed

- **`/session`** Phase 6 scene blocks gain the Introduce and Tokens fields.
- **`/review`** Pass 2 checks both. The "describe once in 10 words or fewer" rule is replaced by the Introduce block.

## [0.38.0] — 2026-10-13

### Added

- **Character stats (`meta/stats.md`).** Table-side stats celebrate what each PC did (killing blows, crits, nat 1s, HP healed, performances, unarmed hits, spells cast and more), including **lanes** that only certain builds can win. Categories live in one catalog block in `meta/stats.md`. Stats are mechanical, never spotlight, and carry no perks. Counts are plain; sums mined from a transcript are rough (`~n`) until the DM corrects them.
- **One shared ledger, `historian/sessions/_stats.md`,** for both campaigns, so flat Strahd sessions are covered too. The `_` keeps it out of validate, the index and the inventory.
- **`scripts/stats-standings.py`** (logic in `scripts/lib/stats.py`): one session's awards (ties share, ⭐ personal bests), season leaderboards (top three, reset at each world swap), lifetime hall of fame, and the previous season's final standings when a session opens a season. `--json` for machines. Tests in `tests/scripts/test_stats_standings.py`.
- **Stats slides in the recap deck.** The runner builds them from the ledger and slots them in before "Next time…": "While you were in Barovia…" after a Strahd season, "Last session's honors" (award cards), and "The standings" (bars plus a hall-of-fame strip). Generated, never written into `_slides.md`.

### Changed

- **`/transcript`** ledgers stats per PC with catalog ids, and the inbox note gains a `## Stats` section.
- **`/recap`** asks about stats in Phase 2, confirms them as a numbered per-PC list in Phase 5 and writes the ledger, then proposes in-world **fame** beats (`F1.`) that only become canon as DM-approved Phase 5.5 events.
- **`meta/recap-slides.md`** places the stats slides and exempts them from the "story, not mechanics" voice rule.
- **`session-cards.py`** adds `stats` to each `previously[]` entry (additive; null when unledgered). The `Slide` type gains an optional `html`.

## [0.37.0] — 2026-10-12

### Added

- **NPC voice records (`meta/voice.md`).** NPCs and antagonists can carry a `## Voice` section with two layers: a **core** (Signature, Never, Tell) that changes only by correction or a DM-called arc shift, logged under `### Arc`, and a **now** layer of at most three lines, each citing the session that caused it. `Said at the table` keeps up to five verbatim lines. New optional frontmatter: `voice` (the core in one line) and `voice_confirmed` (a Stamp Pattern stamp). Both added to the NPC and antagonist schemas.
- **`/recap` voice shifts.** Phase 2 asks for lines worth keeping (from the inbox note's `Quotable lines` first). After the affinity nudges, Phase 5 proposes lines, now changes, core changes and new voices as a numbered confirm-list, and restamps `voice_confirmed` on every NPC on that list. Quotable lines from `/transcript` no longer vanish when the inbox note is deleted.
- **`todo-brief.py` `--- NPC VOICES ---` block.** Flags an NPC whose last `key_npcs` appearance is newer than their `voice_confirmed`, and a voice section with no stamp. `/todo` lists them as backlog. Tests in `tests/scripts/test_todo_brief.py`.

### Changed

- **`/voice` caches in the layered shape** and sets `voice` and `voice_confirmed`. It never edits an existing layered section; it reports drift for `/recap` to settle. A legacy `## Voice` (such as Strahd's single line) gets an upgrade offer. Played lines outrank planned Quick-Reference notes.
- **`/session` and `/review`** treat a file's `voice` line as the fixed core and play the now layer on top.

## [0.36.0] — 2026-10-12

### Added

- **`scripts/label-check.py`.** Checks that a session's combatant labels agree everywhere they are written: the plan's `Label (party-facing):` lines, its Combatants At a glance list, the roles in `tokens.txt`, and the token lines of its battlemap layouts. `--stub` appends a tier-1 `tokens.txt` rule for each label with no role (real name and stat block in the note, regex guessed from the stat block) and prints paste-ready layout token lines; it never edits layouts or picks art. `/review` Pass 2 runs it. Shared parsers live in `scripts/lib/labels.py`. Tests in `tests/scripts/test_labels.py`.

### Fixed

- **`prep-status.py` read labels from the whole plan,** so a known NPC labelled by name (Mara) showed up as a missing token role. It now reads only `## Combatants`, the same scope as the token rules, and points to `label-check.py --stub` when a role is missing.

## [0.35.0] — 2026-10-12

### Added

- **Token upload ledger.** `maps/battlemaps/tokens-uploaded.txt` (tracked) lists every token already in the Roll20 art library and the session it went up in. `token-kit.py` never re-adds one: it counts toward its role's choices and the README lists it under the role as already in Roll20. New flags: `--uploaded` records a session's kit after upload (`--from <dir>` records another folder), and `--forget <n|all>` drops lines after a Roll20 purge. `prep-status.py` flags a built kit that was never recorded. Tests in `tests/scripts/test_token_kit.py`.

### Changed

- **One flat token folder per session (kit layout changes).** `token-kit.py` now writes every image straight into `session-<n>/tokens/` (no per-role subfolders), so the whole kit drags into Roll20 at once, and the README moves beside it as `session-<n>/tokens-README.md`. Kits are never split per map. Kits built before this keep the old layout until rebuilt; `prep-status.py` reads both.

## [0.34.0] — 2026-10-12

### Added

- **`scripts/prep-status.py`.** A session's prep checklist built from its files instead of by hand: plan state and date, unset `<placeholders>` with the beat they sit under, flow beats by marker, linked loot that isn't confirmed, layouts with missing or stale renders, combatant labels with no `tokens.txt` rule, whether the token kit is built and current, stale PC levels, the search index, and unchecked lines in the folder's `_tasks.md`. `_tasks.md` now holds only what no file can show (cards, questions for players). `/review --ready` runs it, and `/todo` folds its lines into Do soon. Tests in `tests/scripts/test_prep_status.py`.

## [0.33.0] — 2026-10-12

### Added

- **Spine first.** `/session` Phase 5 now shows a numbered spine before any prose: scenes, one-line beats with their node ids and flow graph kind, choices with their costs, one line per fight and a choice-count line. The DM edits by number (numbers never shift) and says **go** to write the folder or **chat** to keep the plan in chat. If the act's flow set or an existing `_flow.md` already draws the session, the spine starts from its nodes.
- **Commit pass.** New `/session` Phase 7 lists which beats now meet the flow graph commit gate, which don't and why, and any spine changes fleshing turned up. The DM approves by number; nothing is flipped to `[x]` without that.

### Changed

- **`/session` Phase 6 fleshes only the approved spine.** Each beat becomes a `####` node heading; no beats are added, renamed or reordered while fleshing. On **go** it always writes `_flow.md` (previously offered) and reports the `/review` close list instead of pasting the plan into chat. The choice check moved to the spine. `/review` in `/session` mode no longer adds beats; it proposes them. `tests/commands/session/spec.md` gains the spine and commit-pass checkpoints.

## [0.32.0] — 2026-10-12

### Added

- **Party-facing labels.** `/session` (Phase 5) gives every combatant a `Label (party-facing):` line beside its kit line: the one-to-three-word name the party uses before learning the real one (a job or a look, never a stat block or a bare weapon, unique per encounter, numbered only for lookalikes). The Combatants at-a-glance list leads with it. The label is the Roll20 token label, the `tokens.txt` role (lowercase, hyphenated) and the first word of a map layout's token line. `/review` Pass 2 checks it.

### Changed

- **Everyone gets a real name.** `/session` and `/review` Pass 2 now name every person and animal the plan puts in front of the party, walk-ons included, so anyone can talk. Narration can still leave them unnamed. This replaces the old rule of naming anonymous speakers only on request. Session 30's plan, layouts and token kit use the new labels.

## [0.31.0] — 2026-10-12

### Added

- **Budgeted token kits.** `scripts/token-kit.py` builds a session's Roll20 token kit from the FA Tokens Library zip inside a storage budget (default 30 MB of the free tier's 100 MB). It reads a tiered per-session manifest (`maps/roll20 assets/session-<n>/tokens.txt`: combatants, then named NPCs, then walk-ons) and tops up from the evergreen `maps/battlemaps/tokens-common.txt`. It downscales to 280 px per square and names files by role so they can be searched in the art library. It also writes a README with Roll20 sizes. Session 30's kit: 269 tokens, 22.8 MB. `maps/battlemaps/CLAUDE.md` documents the workflow.

## [0.30.0] — 2026-10-12

### Added

- **Roll20 upload purge.** `maps/battlemaps/roll20-purge.js` is a browser-console script that bulk-deletes uploaded Roll20 assets to get back under the free 100 MB storage quota. It works through Roll20's internal list and delete endpoints. `maps/battlemaps/CLAUDE.md` points to it from the kit workflow.

## [0.29.0] — 2026-10-12

### Added

- **Player-facing kit lines.** `/session` (Phase 5, Encounters) now writes a `Kit (player-facing):` line for every combat-capable enemy and NPC: one italic sentence of the armour and weapons the party can see, matching the stat block, with no name in it. `/review` Pass 1 backfills missing ones. Session 30's combatants and Mara Tull carry them.

## [0.28.0] — 2026-10-12

### Added

- **Recap slides: Voice rules.** `meta/recap-slides.md` gains a `## Voice` section: tell it as a story, not mechanics (no check-, damage- or rules-sounding words); only what an NPC actually said, so a reward the plan names stays off the slides until it was promised out loud; "the party", not "you"; vary verbs; plain words that read well aloud.

### Fixed

- **Session 29 deck** reworded to the new rules. The fox's promise no longer names the spear, which the fox never said.

## [0.27.1] — 2026-10-12

### Removed

- **Recap slides' empty art column.** It was held for pixel art, which is dropped: the group doesn't want AI-generated art. Slide text now spans the stage, capped at 1200px wide so lines stay readable when screen-shared. The reserved-image note is gone from `meta/recap-slides.md`.

### Fixed

- **`.template-sync`** now ships `meta/recap-slides.md`, which `/recap` Phase 8 reads.

## [0.27.0] — 2026-10-10

### Added

- **Recap slides.** The session runner's "Previously on…" card has a **Slides** button that opens a fullscreen, party-facing carousel of the previous session, built for screen-sharing at the table. Arrow keys, Space or click move; Home and End jump; Esc closes; F toggles browser fullscreen. Each slide leaves an empty column for the per-character pixel art planned for later. New `app/pages/home/session/slides.ts` (+ CSS and spec).
- **`meta/recap-slides.md`.** The deck rules: homebrew only, DM-approved, written once. Covers the fixed slide order (title, previously-on, scenes as played, choices, the party, next time), about 40 words per slide, and party-safe sources. Every draft gets a names check: seen is not known, so a name the DM's sources mention stays off the slides until the DM confirms the party learned it. Private PC moments stay in. The deck lives in `_slides.md` in the session's historian folder, which the entity scan skips.
- **Session 29 deck.** A one-time `_slides.md` written by hand, so Session 30 opens with slides.

### Changed

- **`/recap` Phase 8** now drafts a homebrew session's deck as a numbered list. The DM edits it by number and approves it, then `/recap` writes `_slides.md`. The group-chat blurb is still offered afterwards, drawn from the approved deck. Strahd recaps are unchanged. `tests/commands/recap/spec.md` gains the matching checkpoint and output contract.
- **`session-cards.py`** emits `slides: [{title, md}]` on each `previously` entry, read from the folder's `_slides.md` (empty when there's none). `PreviousSession` in the runner's `types.ts` gains the field.

## [0.26.2] — 2026-10-10

### Fixed

- **Campaign view froze when zoomed in.** The swimlane built one tick node for every day across the whole timeline: about 940,000 DOM nodes and 14–23 s per wheel step at deep zoom. It now draws ticks only for the visible slice plus a buffer, and refills them as you pan. `buildTicks` takes an optional day-index window, and `Axis` gains `ticksIn(x0, x1)`. Zoom steps hold at about 70 ms.
- **Wheel zoom redrew at max/min zoom.** It no longer redraws when the level is pinned.
- **Campaign view canvas could pass the browser layout limit** (80M px; Chrome breaks past about 33.5M). Max zoom is now capped at a 16M px canvas (`MAX_CONTENT_PX`).
- **Session 29 stretched the Campaign view to 1,291 years.** A session in a campaign with no in-world dates fell back to its real-world `played_date` (2026) next to Strahd's year 735. `timeline-data.py` now uses the real-world fallback only when no campaign has in-world dates. Otherwise it places the session one day after the previous dated session and warns on stderr that the date is a placeholder, not canon.

## [0.26.1] — 2026-10-10

### Added

- **`tests/commands/recap/spec.md`.** An audit contract for `/recap`, the command that writes canon. It sets the required scripts, read budget, nine interaction checkpoints and output contract, and treats any write made before its confirmation as a fail. It ships in the template.

### Fixed

- **`/recap` couldn't find a plan readied with `/review --ready`.** Phase 1 only looked for `state: draft`, but `--ready` sets `state: planned` (as Session 30 is now), so `/recap` would have reported that no session exists. It now accepts both.
- **`/recap` reads party levels from `party-status.py`** instead of opening each PC file.
- **`/recap` now runs `validate.ps1 -Scope links`** after its writes, as root CLAUDE.md requires before canonizing, and reports only errors in files it touched.

## [0.26.0] — 2026-10-09

### Added

- **`session-brief.py` prints a CAMEO PLAYERS block:** every active `role: cameo` player in `meta/players/` with availability, preferences and description, plus a flag for any filled cameo questionnaire not yet ingested.
- **`meta/settlements.md` → Travel Legs.** The travel-leg procedure (paces, clock advance, 1–3 geography-derived stops) moved here from `/session`, which now points to it only when a plan includes travel.

### Fixed

- **`/session` Cameo Candidates never found ingested cameo players.** It grepped `questionnaires/` for `filled: true`, but ingestion writes cameo players to `meta/players/`, so MacLeod (`role: cameo`) could never surface. It now reads the brief's CAMEO PLAYERS block, with no greps or file reads.

### Changed

- **`/recap` no longer copies rules from meta files.** The affinity magnitudes and bands now come from `meta/affinity.md`, and the daypart cue rules from `meta/events.md` → Dating events. Each rule lives in one place.

## [0.25.1] — 2026-10-09

### Fixed

- **`.template-sync` ships a working engine again.** It listed 15 `.ps1` scripts that the Python migration had deleted, and it was missing 26 `.py` scripts (`session-brief`, `todo-brief`, `party-status` and others the commands call), four commands (`/flow`, `/review`, `/spitball`, `/transcript`), and five engine meta files (`affinity`, `events`, `flow-graphs`, `player-agency`, `spitball`). Commands and scripts now sync by wildcard (`.claude/commands/*.md`, `scripts/*.py`, `scripts/*.ps1`, `scripts/lib/*.py`), so new ones ship without an edit. The pytest suite (`tests/scripts/*.py`) and the shared `.claude/settings.json` hook now ship too. The orphaned `scripts/inkarnate-fetch.py` (replaced by `fetch-maps.py`) and its test are excluded.

## [0.25.0] — 2026-10-09

### Changed

- **`maps/CLAUDE.md` split into three files, so map work loads only the rules it needs.**
  - `maps/CLAUDE.md` (about 3KB) keeps the shared rules: no committed images, the two kinds of map, and handing map work to Jeff.
  - `maps/world/CLAUDE.md` (about 11KB) holds masters and tiles, the four hard rules, re-export and city graduation, Grid Scale, Climate Rules, City Marker ID Format, and the map/region scripts.
  - `maps/battlemaps/CLAUDE.md` (about 7KB) holds layouts and renders, standing location maps, and Roll20 asset kits.

  World-map work now loads about 14KB of rules instead of 19KB, and battle-map work about 10KB. **Grid Scale, Climate Rules, City Marker ID Format and the graduation checklist now live in `maps/world/CLAUDE.md`**, and every reference in meta, templates, scripts and README is updated.
- **`scheduler/CLAUDE.md` points to the battlemap rules.** Session layouts (`<Session folder>/maps/*.txt`) live under `scheduler/`, where `maps/` rules never auto-loaded.

### Removed

- **The "Current maps" list in `maps/CLAUDE.md`.** It was a status list inside an instruction file and would have gone out of date; `ls maps/battlemaps/` gives the same answer. Its one design note, that the Golden Lioness outdoors map stays a 5-ft battle map, moved into the battlemap rules.

### Fixed

- **`.template-sync`** now ships the new `maps/world/`, `maps/battlemaps/` and `recaps/` CLAUDE.md files, and no longer lists the deleted `entity-ingest.md`.

## [0.24.0] — 2026-10-09

### Added

- **SessionStart hook in a shared `.claude/settings.json`.** It runs the new `scripts/session-start.py`, which prints the engine version, recent changelog highlights, unbumped engine commits, search-index staleness, recap-inbox notes and untranscribed recordings. This replaces the hand-run start-of-session ritual of four or five tool calls. Collaborators get it on clone; it needs `uv`.
- **`recaps/CLAUDE.md`.** The audio pipeline rules (speaker labels, shared microphones, detached runs) moved out of root and load only when working in `recaps/`.
- **Map Scripts section in `maps/CLAUDE.md`.** Lists the ten map, region and naming scripts that used to sit in the root table.

### Changed

- **Root CLAUDE.md is down from about 31KB to about 22KB** (roughly 2.3k fewer tokens a turn). The scripts table keeps only cross-cutting scripts; command-specific briefs are named in their command files. The index-staleness and version-orientation rituals collapse into a Session Start section. The recap inbox and recording triggers shrink to four bullets.
- **`version-check.py` exposes `engine_status()`** for reuse. Its output is unchanged.
- **`# consumers:` headers** now name the file that actually references each script.

## [0.23.0] — 2026-10-09

### Added

- **Command frontmatter.** Every file in `.claude/commands/` now opens with a quoted `description:` and, where it takes arguments, an `argument-hint:`. Claude Code's command list and model invocation read these, so `pc-backstory` and `entity-questionnaire` now say what triggers them. New commands need both fields.
- **`scripts/commands-list.py`.** `/commands` now builds its list from the command files, so it can't drift. Replaces two hand-kept lists that had each lost six or seven commands.
- **`session-brief.py` reports search-index staleness** (`SEARCH INDEX STALE` / `NEVER BUILT`). `/session` Step 2 relays the line instead of reading the stamp and running `git log` by hand.
- **`threads-brief.py` prints each entry's `[campaign: …]` tag**, so a homebrew `/session` can drop Strahd threads without opening files. The tag is appended; existing fields are unchanged.

### Changed

- **`/session` Phase 3B Step 1 runs `threads-brief.py`** instead of sweeping historian frontmatter by hand.
- **The index staleness check lives once in `scripts/lib/common.py`** and covers `spitball/`, matching the indexer. `todo-brief.py` used to miss it.
- **`/recap` Phase 7 deletes the `recaps/inbox/` notes file** once Phases 4–6 are written. The summary reported this before, but no step actually did it.
- **The root CLAUDE.md command list is gone.** It now points to command frontmatter and `/commands`, and saves about 2KB a turn.

### Removed

- **`.claude/commands/entity-ingest.md`.** The `CLAUDE-INGEST` auto-trigger now runs the full Ingestion Mode in `entity-questionnaire.md`. The stub skipped the `filled: true` marker, so questionnaires taken in through it never surfaced as `/session` cameo candidates. Nobody typed it, and its only caller is updated, so nothing breaks.

### Fixed

- **Stale `.ps1` references.** The `region-*` rows in the scripts table and `/event`'s semantic-search call now use the `.py` scripts.

## [0.22.0] — 2026-10-09

### Added

- **Player agency has its own rules: `meta/player-agency.md`.** It sets out what counts as a real choice (the players know they're choosing, more than one option works, the options cost different things, the consequence shows up), and party choices versus character choices. It gives a light cadence: about two or three party choices and one character choice a session, no run of more than about three reaction-only scenes, and at least one choice per act that changes where the story goes. Committed beats stay; choices are added around them. It also lists the railroad warning signs.
- **`/review` Pass 5 — Choices.** It counts the plan's real choices, flags the railroad warning signs, and proposes a draft fix for each one. It never reopens committed beats.
- **`choices:` historian session field (optional).** `/recap` asks a new Phase 2 question 8 and records what the party or a player decided and what it set in motion. `/session` greps recent `choices:` and pays at least one off visibly.

### Changed

- **`/session` reads `meta/player-agency.md` every run.** Choice bullets are marked `Choice (party):` / `Choice (<PC>):`, the plan is checked against the cadence before it's written, and a **Choices** bullet in the Engine notes lists every choice point.

## [0.21.0] — 2026-10-08

### Added

- **Red dots on the world map are big cities.** Every city-registry marker stands for a city of thousands or more. A graduated dot gets `importance: major` or `critical`, a population to match, and a trade route. Towns, villages and hamlets stay below map resolution and never get a dot. Stated in `maps/CLAUDE.md`, `meta/settlements.md` and the registry header.

### Changed

- **Calenmere's river names are settled.** The Moorthistle is the upper border branch (purple/red), a tributary of the **Broadwend**, the big river to the bay (red/navy). River F is now the **Bayward**, which reaches the bay at Tassad. The world master's old "Bayward River" label sat on the Broadwend, and its Inkarnate relabel is pending (`todo-worldmap.md`).
- **Registry IDs in the Calenmere Basin draft re-matched.** Nine of the twelve anchors pointed at the wrong dot. Each now comes from its political-overlay number. Tassad's alias moved from `C05-04h` to `C06-05a` (overlay dot 17, where its label now sits).

## [0.20.0] — 2026-10-08

### Added

- **`/review` polishes a session plan before it runs.** `/session` builds a plan; `/review [session] [--ready]` reviews one that already exists, in four passes. **Description & Dialogue** fills thin scenes and keeps lines plain and cued. **Names & People** checks new names for collisions and describes each person once, where they first appear. **Cuts & Renames** sweeps a removed or renamed node out of `_flow.md`, the Engine notes and the frontmatter. **New Canon** lists every fact the plan sets under *For `/recap`*. Standalone runs present numbered findings and apply what the DM approves; `--ready` sets `state: planned`.

### Changed

- **The Description & Dialogue Pass moved out of `/session` into `/review`.** `/session` Phase 6 now reads `review.md` and runs its passes when it writes the plan, so `/session` no longer loads the pass on every run. Behavior is unchanged, apart from the three new passes now also running at write time.

## [0.19.0] — 2026-10-08

### Added

- **NPC lines are plain and cued.** `/session`'s Description & Dialogue Pass gains two rules. **Plain over clever:** each line states its point outright, so the DM gets it on a cold read. If a line needs a gloss, rewrite the line instead. **Every line has a cue:** the plan says what in the scene prompts the line, and a character tangent is set off by a concrete object or moment, ideally from the location's file. Prompted by Session 30's review, where several lines read as vague and one tangent came from nowhere.

## [0.18.0] — 2026-10-07

### Added

- **Difficulty checks the party's offense, not just the monsters'.** Session 29's fight was planned at Standard lethality and ended in two rounds with almost no damage taken. Most raiders died before acting. `meta/difficulty.md` gains **rounds-to-clear (RTC)**: total monster HP ÷ party damage per round. Under 2 means the fight ends before rounds-to-down (RTD) matters. It also adds a **one-hit body** rule: a monster with HP at or below one average PC hit counts as half a body. Fights meant to sting need RTC 3+ and at least one creature that survives two hits.
- **Light attrition sizes the main fight at Hard or Deadly.** A fresh party facing one fight goes all-out, so few fights means each must be harder.
- **Encounter writeups state their DMG XP band** before the RTD and RTC checks (`/session` updated to match). Session 29's ~500 XP sat under Easy and nothing flagged it.
- **Budget at the level the party fights at.** Level-ups planned before or during a fight count in its math.

## [0.17.0] — 2026-10-07

### Added

- **Session runner shows a written recap.** A session plan may carry its own `## Recap` section, a hand-written read-aloud version. The runner's recap card leads with it in place of the previous session's one-line description, and the plan panel leaves it out so it isn't shown twice. Entities it mentions are picked up like the rest of the recap. Plans without the section render as before.

## [0.16.0] — 2026-10-05

### Changed

- **Spitballs may be deleted at any time.** This reverses the old "nothing is ever deleted" rule in `meta/spitball.md`. Nothing outside `spitball/` may link to a spitball: canon, plans, player files and `/todo` must carry the substance themselves, and anything important gets relocated (suggest it to the DM). Every spitball now opens with that instruction as a blockquote. `/spitball` writes it into new files, and `--promote` copies the idea into the flow node instead of linking back. Stated in `CLAUDE.md`, `meta/spitball.md`, `spitball/README.md` and the command. **Breaking for anything that links into `spitball/`.** The existing links (Session 29's plan, MacLeod's player file, `/todo` item 69) were replaced with the content itself.

## [0.15.0] — 2026-10-05

### Added

- **Session runner shows what's established.** A session folder can carry an optional `_established.md`: table-safe facts about the town, region and world, one `##` section per scale. `scripts/session-cards.py` sends it as `established`, and the runner's side panel lists it under **Established**, above the session plan, with wikilinks opening their entities. Session 29 has one, built from its `_world-questions.md` prep (Ashford; Stonemarch and the Moorthistle; Velmora and Aethryn), with DM-only lines marked.

## [0.14.0] — 2026-10-05

### Added

- **Battlemaps, rendered from text.** A session's maps are now text grids kept beside the plan (`<session folder>/maps/*.txt`, one char per 5-ft square, gitignored as local reference), with tokens, zones and labels by grid ref. `scripts/battlemap.py --session <n>` renders each one twice into `maps/battlemaps/session-<n>/` (gitignored): a clean VTT image, 70 px a square (`--px 100` for Foundry), and a DM key with grid refs, tokens, zones and a legend. Session 29 has three: the New Wing fight, Halsby's woods, and the Lioness's old core. Its plan now names each position by grid ref.
- **Standing location maps.** `maps/battlemaps/<location>/` holds maps of a place that are kept and grown across sessions, rendered beside their layout (`battlemap.py <folder>`). The Golden Lioness has two: indoors (ground floor, core and wing) and outdoors (the lot, with open ground west, southwest and south for base building, down to a dock on the tributary). Grid refs now run past Z (AA, AB…).
- **Two map kinds, no hybrids** (`maps/CLAUDE.md`). Battle maps (5-ft squares) are built in Roll20, where walls, doors, fog, lights and GM-layer reveals live. Overview maps (world, region, town; anything coarser) are built in Inkarnate. A map is never both: a place that needs both gets two maps.
- **Town-scale maps.** A layout can set `scale: <feet per square>` (default 5). Ashford has a first draft at 25 ft a square (`maps/battlemaps/ashford/`): the tributary bending behind the Lioness and south past the ford, the market square, and markers for the named places. Most placements on it are not canon yet, and the map says which.

## [0.13.1] — 2026-10-05

### Fixed

- **Session runner froze on cards with indented quotes or headings.** The markdown renderer never moved past an indented `>` or `#` line (Scene 5's read-aloud box in Session 29), which hung the tab. Indented quotes and headings now render, and no line can stall the renderer again.
- **Session runner search now finds confirmed loot.** Items in `meta/loot-options/` with `status: confirmed` (The Shadowless Spear, Earshot Crystals, The Unfinished Binding) are indexed as items, open in the side panel labeled "loot", and resolve the plan's `[[wikilinks]]` to them. Options still under discussion stay out.

## [0.13.0] — 2026-10-05

### Added

- **Description & Dialogue Pass in `/session`.** It runs when a plan is saved to `scheduler/`, and again when the DM confirms a draft as `planned`. The pass walks every scene and flow node and fills the thin spots: a read-aloud box before any choice the players make from what they see, 2–4 sample lines per speaking NPC (plus their replies to likely pushes and to each branch outcome), what a discovery feels like, how each planted name gets said, lines for the enemies mid-fight, and a line for each contingency whose tone changes. Everything it adds is marked as guidance for the DM to improvise from, not a script. It is grounded in the entity files, leaves unset canon as `<placeholders>`, and files each addition under the existing node heading so the session runner shows it on the right card. Session 29's plan got the first pass.

## [0.12.0] — 2026-10-05

### Added

- **Session runner page** (`app/pages/home/session.html`; `npm run home`, then the **Run session** button or `/session.html`). It walks the next planned session one card at a time, one card per flow-chart node. Each card shows the node text, any plan notes from `_flow.md` that name it, branch buttons for the real forks, and the scene's written prose underneath. When a scene runs in parallel with no arrow into it (Halsby's intro), the runner offers "Cut to Scene 1b" first. Dashed edges show up as asides. A map rail jumps to any card. The side panel holds entity search, the party strip, entities on the current card and scene, the act roster, and the plan's other sections. An entity opens with its canon/pool/plan layer and the session's NPC quick-ref. Keys: → / Enter go forward, 1–9 pick a branch, ← steps back, `/` searches. The walked path survives reloads and can be copied for `/recap`. Auto-surfacing skips the other season's entities and PCs; search still finds everything. `$SESSION` picks a different session folder.
- **"Previously on…" card.** Every session the runner loads now opens on a recap of the session before it. The card is built from that historian record's `description`, `recap` and `cliffhanger` fields, in the CLAUDE.md recap format: a narrative lead, then TL;DR bullets (party status, the plan's `loose_threads`, the cliffhanger), then the full recap, collapsed. Nothing needs writing by hand: it appears once `/recap` has canonized the previous session. When the previous session belongs to the other season, a "Last time in this world" block adds the last session played in this one.
- **Scene notes grouped by card.** A scene's written prose shows as one collapsed dropdown per flow-chart node, in flow order: number, kind, id and title on the closed row, the prose inside, and a jump button. Prose is filed by `#### S1_ID — title` headings in the plan's `### Scene` sections; text above the first one becomes a Setup dropdown, and a node with no prose shows its flow-chart lines. A plan without node headings falls back to one dropdown per bold label (`**Beats:**`, `**The fork:**`). Session 29's plan is re-filed this way, lines moved but not reworded.
- **`scripts/session-cards.py`**: the extractor behind the page. It reads frontmatter only for entities, and the page fetches bodies on demand.

### Fixed

- The home page's Python runner (`app/pages/home/run-python.ts`, now shared by both data plugins) tries `uv run` first and moves to the next interpreter on any failure. Before, a Windows Store `python3` stub stopped the search, so the timeline page loaded no data.
- **Timeline axis no longer mixes in real-world dates.** Before, a session with no `in_world_end_date` was plotted at its real-world `played_date`, so the Strahd axis ran from year 734 to 2026 and crushed every beat. `scripts/timeline-data.py` now uses the real-world fallback only for a campaign that has no in-world session dates at all. Otherwise a session missing the field takes the previous session's in-world date, and the script prints a warning to stderr. Sessions 16–28 now carry `in_world_end_date`, worked out from their canon event dates.

## [0.11.0] — 2026-10-04

### Changed

- **"Google Drive notes" are written for the players.** `/transcript` Phase 6 now builds party-facing notes when the DM asks for "google drive notes": nothing the characters didn't experience at the table (no DM asides, NPC secrets, unlearned names, or foreshadowing), and no conclusions drawn for the party (NPC statements reported as claims, theories credited to whoever voiced them, open questions left open). Possible spoilers are listed for the DM in the hand-off message, not in the document. The `(??)` mark and its legend are dropped from the export. The root `CLAUDE.md` pointer is updated to match.

## [0.10.0] — 2026-10-04

### Added

- **`meta/loot-options/Party/` holds shared party items**, one copy per PC. It has no README and sits outside the nine-per-character composition rule. Item files use `character: Party` and `player: all`. Documented in `meta/loot-options/README.md`.
- **The Earshot Crystals** (`Party/misc/`), the first party item, `status: confirmed` for Session 29: touch-to-speak telepathy, words only and past language, to one holder in sight or to "all" holders within 300 ft, with unlimited use. Common, per crystal.

### Changed

- `scheduler/sessions/Session 29 The Mistake/`: the session's item is now the Earshot Crystals, looted from Nella's raiders, who carry them but never use them. Nella and a few of her crew keep theirs and can overhear "all" messages, a hidden twist revealed only after many fights with her. Dip's Common is removed, and no personalised item lands in Session 29. The act's `## Loot`, the `S1_LOOT` flow node (now `[-]`), `The Stolen Casks`, `Nella` and todo item 15 follow suit.

## [0.9.0] — 2026-10-04

### Added

- **Loot menu items are `draft` or `confirmed`.** Every item file in `meta/loot-options/` now carries `status: draft`. The DM flips an item to `confirmed`, and adds `confirmed_for: "Session NN Name"`, once it is committed to a specific handout. Confirmed is still not canon; that happens at `/recap`. All 45 existing items start at `draft`.
- **A draft item is never named outside `meta/loot-options/`.** Plans, flow graphs, missions, acts, the todo dashboard, questionnaires and notes refer to a draft by character and slot ("a Common from Dip's folder"). A name in a plan reads as a decision and gets carried forward as one. Only the DM confirms an item; a recommendation does not. Written into `meta/loot-options/README.md` (the canonical home), `meta/rewards.md`, the `/session` reading list, and `meta/flow-graphs.md`'s honesty rules.
- **Act-level loot rules for Act 1.** `scheduler/acts/Act 1 - The Hearth at Ashford.md` gained `## Loot`, which overrides `meta/rewards.md` for the act: the party reaches level 5 by the December finale with levels granted one PC at a time, five Uncommons plus one Rare, surprise handouts, and an item history of at most three sentences. The clash between per-PC levels and the rewards file's announce-the-trigger rule is recorded as unresolved.

### Changed

- `scheduler/sessions/Session 29 The Mistake/`: the raid's Common now goes to Dip, not Iggy, and names no item until one is confirmed. The Second String is no longer the recommendation. Iggy keeps his viol spotlight beat.

## [0.8.0] — 2026-10-04

### Added

- **Every session gets its own folder.** `scheduler/sessions/Session {NN} {Name}/` holds the plan as `Session {NN} {Name}.md`, its flow chart as `_flow.md`, and (for `scope: linked`) its encounter files. The whole folder moves to `historian/sessions/` at `/recap`. Previously only `scope: linked` sessions got a folder and inline ones were a bare file. The main file keeps its folder's name, so `[[Session {NN} {Name}]]` resolves either way. **Breaking for anything that globbed `scheduler/sessions/*.md` one level deep** — see Fixed.
- **`_flow.md` — a per-session flow chart in the repo.** A mermaid graph of one session's scenes, forks and fail paths, living beside the plan it maps and travelling with it into the historian. Not an entity: the `_` prefix keeps it out of `validate.ps1`'s entity checks and the semantic index, and it carries no frontmatter. It is a graduated snapshot of the matching file in the act's flow graph set, which stays the live source and the one `flow-status.py` reads; `/flow --session <n>` regenerates the pair.
- **`entity_md_files()` in `scripts/lib/common.py`** — recursive entity discovery that skips `_*` and `CLAUDE.md`, matching the exclusions `validate.ps1` already applied. Every script reading a session directory now goes through it.
- **A plain-language rule for flow graph labels.** Node labels are written as sentences carrying the runnable detail — the roll, the DC, the round count, who wants what — and branch edges are labelled with the choice in the words a player would use. A node reading `casks or Sable?` is a worse map than one that says two bandits are walking the last cask to a cart while the big one is two rounds from dragging Sable out the door. Recorded in `meta/flow-graphs.md` alongside the snapshot convention.
- **`scheduler/missions/The Stolen Casks.md`** — Act 1's opening mission, covering act sessions 1 and 2 (campaign sessions 29 and 30). The Golden Lioness's undelivered ale is carried off during the raid the party lands in; the party runs the cart down before it reaches a Duskwater fence. Both outcome branches are filled, and Nella escapes both times by design.
- **`scheduler/sessions/Session 29 The Mistake/`** — the first homebrew session plan, for Tuesday 2026-10-06. Five scenes, `state: draft`. Numbered **29 continuous**, not "Session 1": act-relative numbering is shorthand only, and a second "Session 1" would collide with Strahd's and break `session-brief.py`'s counter.
- **Rest Clock initialised for Redwater.** `scheduler/campaign/Redwater.md` gained `## Current State (after Session 28)` with a `### Rest Clock (as of: Session 28)` block. The 2026-10-01 long-rest ruling makes it determinate — the transit *is* the rest — so the clock opens at 0 rounds, 0 short rests, freshly rested, with the 24-hour gate restarting at the transit. The clock was initialised at the season swap, not carried across it; Barovia's rounds stay in `Curse of Strahd.md` for when that season resumes.

### Changed

- `meta/schemas/session.md` — canonical paths rewritten for the folder layout; scene blocks are `### Scene N — [Title]`, not `####`. The old spec nested `####` under `##` and tripped MD001 on every session file, and MD001 is not in the pre-commit hook's auto-fixable set, so the prescribed layout could never pass lint.
- `.claude/commands/session.md` — always creates the session folder; offers `_flow.md` alongside the plan.
- `.claude/commands/recap.md` — moves the session's whole folder to `historian/`, not just the file.
- `.claude/commands/flow.md` — Phase 4 mirrors each designed session's graph into its session folder, with the graduation ask spelled out for sets living under a gitignored working directory.
- `scripts/session-brief.py` — the `## Current State` stamp check now accepts `(after Session N)` **and** `(as of: Session N)`. The two campaign files had drifted to different spellings and only one could satisfy the regex.
- `scheduler/acts/Act 1 - The Hearth at Ashford.md` — `campaign: [[Redwater]]` → `campaign: homebrew`, matching the documented season-axis rule. The Redwater edge survives through `relates_to`. Its `## Open` section no longer claims the missions are unwritten.
- `historian/characters/pcs/Iggy.md` — the viol hook ("decode the unfinished final song trapped in the viol") moved `open` → `seeded`, because the Session 29 plan commits a beat to it. Becomes `paid` at `/recap` if it lands.
- `todo-dashboard.md` — item 15 is down to the loot pick; the mission and session plan it asked for now exist.

### Fixed

- **`session-brief.py` reported the wrong next session.** It computed `max(session_number) + 1` across both session directories, so a planned-but-unplayed scheduler artifact pushed the counter past itself — with Session 29 drafted and Session 28 the last played, the brief announced "Next session: #30" and flagged a false milestone. It now reports the first *unplayed* session and names its existing plan.
- **Four scripts globbed session directories one level deep** and found nothing once sessions moved into folders: `session-brief.py`, `session-state.py`, `todo-brief.py`, `party-status.py`. All four now use `entity_md_files()`. `timeline-data.py`, `timeline-gantt.py` and `get_played_spotlight_sessions()` already recursed.
- `meta/loot-options/` is not short of items. A prior audit recorded Iggy's folder as holding 1 weapon against the documented 3; all five PC folders are full at 3 weapons / 3 armor / 3 misc. The Second String sits in `misc/`, not `weapons/`.

## [0.7.0] — 2026-10-02

### Added

- **`/spitball` — non-committal story idea capture.** `.claude/commands/spitball.md` files a loose idea the moment it is spoken, develops it as far as interest carries, and keeps it searchable for later mining. Built for a phone over `claude remote-control`: the capture rule is **file first, develop second** — the file hits disk on the first turn, before any riffing, so a dropped connection costs nothing, and follow-up turns update that same file. The command is forbidden from interrogating the DM for fields; it infers `subtype`, `campaign` and `target` and is wrong cheaply.
- **`spitball/` — a new tracked folder role.** One folder per target act, keyed to the act's full slug rather than a bare `act-1/` (both campaigns currently have an Act 1), plus `unassigned/` for ideas with no home yet. Tracked in git, unlike `workshop/` and `pitch-log/`, because the whole point is reading them back months later from a different machine.
- **Entity mode.** `/spitball <entity name>` is a lookup rather than a capture: it answers with about four lines on where that entity currently stands — what it is, its situation, the two or three relations that matter, anything unresolved — plus a line naming any spitballs or flow-graph nodes that already reference it, then asks one open question and stops. Nothing is written; the *next* message is the idea, filed with the entity pre-populated in `relates_to`. A name inside a proposition (`what if Nella turns on Bane`) is still an idea, and ties are broken toward filing.
- **`meta/spitball.md`** — frontmatter schema, the five-state lifecycle (`raw` / `developed` / `used` / `parked` / `killed`), the capture rule, and the honesty rules. Nothing is ever deleted: a killed idea is cheaper to keep than to re-think.
- **`scripts/spitball-brief.py`** — the pile filtered by frontmatter: target act, kind, campaign, state, heat. Hides `used` and `killed` by default so the live pile is not buried.
- **Mining routes, all four live.** Spitballs are indexed with `source_dir: spitball` so `semantic-search.py --source spitball` finds them by meaning; `/session` Phase 1 and `/flow` Phase 1 surface the ideas aimed at the act being planned, as candidates only; and `/spitball --promote` lands an idea in the act's flow graph as a `[?]` **open** node — becoming a node is not approval.

### Changed

- `scripts/validate.ps1` — `spitball/` excluded from the link check. Half-formed ideas are expected to name things that do not exist; that is the point of them, and without the exclusion every spitball would break graph validation.
- `scripts/index-entities.py` — `spitball` added to the default `--dirs` and to the orphan-prune guard set.
- `scripts/semantic-search.py` — `spitball` added to `--source` choices, so canon searches can also deliberately exclude it. **A spitball must never surface as if it were canon.**
- `meta/flow-graphs.md` — seventh node class `fail` (dusty red, dashed) for designed setbacks and fail floors. Previously these took the grey `open` class, which means *undesigned* — miscoloring documented work as a gap.

## [0.6.0] — 2026-10-02

### Added

- **`/flow` — act flow graph sets.** `.claude/commands/flow.md` builds or refreshes a folder of mermaid maps for an act: an act spine with one subgraph per session, one graph per designed session, and a payoff-slots graph for undesigned room. Branches are drawn where the design actually forks, fail states route back into the spine instead of dead-ending, and inferred material is marked rather than presented as designed. Regeneration preserves existing markers by node id.
- **`meta/flow-graphs.md` — the conventions.** Id scheme, the seven node classes with their exact `classDef` lines, drawing rules, and honesty rules. Previously these lived only inside one gitignored workshop folder's README, so they could not survive a clone or be reused for a second act.
- **Commitment markers.** Every flow graph node prints `[x]` committed / `[-]` draft / `[?]` open before its id, so the chart doubles as a readiness tracker. `[x]` requires a four-part gate: the DM said so, backing notes exist, no open upstream, and the beat is repo-conformant. **The engine never self-commits** — it proposes, the DM flips. Each graph file ends with a commitment ledger naming the backing source for every committed beat.
- **Node ids are printed in the labels.** A node's visible first line is its literal mermaid node id (`S1_EXAMPLE`), which makes a beat nameable in conversation and findable with a grep — the id is otherwise invisible in a rendered diagram.
- **`scripts/flow-status.py`** — commitment coverage per graph, plus two integrity checks: committed beats sitting downstream of uncommitted work, and labels whose printed id does not match the mermaid node id. Discovers sets repo-wide, or scans one with `--set`.

## [0.5.0] — 2026-10-01

### Changed

- **The world is named: `data/locations/regions/Homebrew World.md` → `data/locations/regions/Aethryn.md`.** **Aethryn** (AITH-rin) — Greek *aithēr* "upper air" + Welsh *bryn* "hill" — chosen 2026-10-01 from a shortlist built on Latin/Greek/Germanic/Welsh roots, deliberately carrying **no** tie to the Whatwill cosmology so the name commits the setting to no biome, faction, or founding event. `"Homebrew World"` and `"The World"` are both kept as aliases, so existing `[[Homebrew World]]` links still resolve; the nine entities that used the old link were repointed to `[[Aethryn]]` anyway. The entity's `state: draft` — held only until the world had a name — is lifted to `stable`.
- **World and campaign names are separate layers.** **Aethryn** is the world; **Redwater** is the first campaign run in it. A later season in the same world gets its own campaign document and does not rename the world.
- **`campaign:` field clarified in `CLAUDE.md`** — the value is the **season axis** (`strahd` / `homebrew`), not the world name and not the campaign document. Everything set in Aethryn stays tagged `homebrew` no matter which campaign runs there, so the 46 existing `campaign: homebrew` entities were left untouched by the rename. This replaces the old `campaign: <new-world-name>` wording, which implied a repo-wide retag on naming day.
- `scheduler/campaign/Redwater.md` — naming note rewritten (both layers now settled), setting link repointed, and the "Name the world and campaign" checklist closed except for the still-missing naming questionnaire.
- `todo-dashboard.md` — item 19 (world has no name) deleted per the open-items-only rule. Item 26 rewritten: `questionnaires/world/naming/world-naming.md` still does not exist and `naming-status.py` still errors, but what it owes now is the *remaining* naming work (regions, factions, provisional map labels), not the world's own name.

## [0.4.0] — 2026-10-01

### Added

- **`meta/rewards.md` filled.** The file was a blank template; every section now carries real rules. Gold is stated as **party totals** calibrated to five PCs at level 4–5 (minor 10–50 gp · standard session 100–250 · major 300–700 · exceptional 1,000–2,500), with a ×2.5-per-tier scaling rule and the base-building numbers (250–500 gp/room, ~25 gp/PC/downtime) named as the anchors they were tuned against. Magic items are scarce-but-present with a Common ceiling and ~one Uncommon per PC per act, strict RAW attunement, and no magic shops — permanent items come from loot, payoff, or a station the party built. Narrative rewards carry a recordability test: if it can't be written into an entity's frontmatter, it was flavour, not a reward.
- **Leveling system decided: hybrid milestone with an announced track** (Jeff, 2026-10-01). The DM decides *when* a level lands and paces it on the fly; naming the next trigger out loud is the part that is **not** optional. No XP bookkeeping, so a roleplay-only session can still level the party. Soft band of 2–4 sessions per level at tier 1–2. This is the standing answer to the Session-28 levelling complaint, and it pairs with the deliberate level-4 hold on arrival — when a level is held, loot carries the weight, and a held level with no item compensation is the failure mode the file names outright.
- **`meta/loot-options/`** — a five-option item menu per PC (Iggy, Dip, Luci, Odibli, Halsby) — one folder per character, with `weapons/`, `armor/` and `misc/` subfolders and **one item per file**, each carrying `class`/`form`/`rarity`/`attunement` frontmatter so the folder can be filtered or scripted without parsing prose. The character's own `README.md` holds the character and player read, pick order, and caveats. Each character gets **one weapon, one piece of armor, three misc**, and every option is stamped for the current **levels 4–5** bracket with rarity, attunement, and an **At 6–8** scaling line. **Items carry no plot** — nothing is tied to a location, NPC, faction, or open thread, so the story picks items rather than items committing the story; where an item comes from is a session-planning decision and is deliberately not recorded. Every option is argued from the character's sheet and the player's observed table behavior, since `meta/players/` is still blank templates. **Not canon and not entities** — `meta/` is outside the entity dirs, so nothing here is validated, indexed, or in the world until it is handed over at the table and canonized.

## [0.3.0] — 2026-10-01

### Added

- **`scheduler/acts/Act 1 - The Hearth at Ashford.md`** — the first homebrew act, filled from the workshop design. The Cael–Marlow feud is the `central_conflict` but runs as discoverable backdrop; the spine is the Golden Lioness foothold and its three-tick stake ladder (10% → 25% → 40%). Carries the act-level difficulty curve (5/10 → 8/10 with opt-in escalation), which lives here and deliberately **not** in the campaign-agnostic `meta/difficulty.md`. Four designed sessions inside the season's eight slots. Missions are still unwritten.
- The Act 1 entity spine, graduated out of `workshop/` into `data/`: [[Ashford]] as a city, [[Aashal-Groon Mellenegon Borak]] ("Asher") as a `tier: lesser` deity, the two feuding lords, Harrow Bane's band, and the four Ashford townsfolk. The Golden Lioness gained `city: Ashford` and an unopened brewery wing **added on top of** its existing character.

### Changed

- **`scheduler/campaign/Homebrew Campaign.md` → `scheduler/campaign/Redwater.md`.** The campaign is named Redwater, after the red/purple border-river the opening act turns on. `"Homebrew Campaign"` is kept as an alias, so existing `[[Homebrew Campaign]]` links still resolve — nothing needs updating. The **world** is still unnamed; that rename, when it comes, applies to `data/locations/regions/Homebrew World.md`.
- Sable Wren's patron reskinned from the unnamed hearth spirit to Asher, the deep-water being under Ashford. Her pact, her tenure, and how she got the building are unchanged.

### Fixed

- **`Act 1 - Placeholder` was retagged `campaign: strahd`.** The 2026-09-30 `/transition` run retagged it `homebrew` on the assumption it would become the first homebrew act — but four Strahd historian sessions (11–14) and the paused mission `Find the Wine Wizard` reference it as their act, so a homebrew tag pointed five Strahd records at a homebrew act. The file is now explicitly a Strahd stand-in, and the homebrew act is a separate file. No Strahd record was edited; their links still resolve.
- **`scripts/session-state.py` reported the wrong party.** It read the party table from `campaign_files[0]` — whichever campaign file globs first, which alphabetically is `Curse of Strahd.md` — so `[PARTY]` listed the paused campaign's four PCs instead of the active campaign's five, omitting Halsby entirely. It now picks the file with `state: active`. Same class of bug as `9fbdbaa`, which fixed it in `session-brief.py` and left this script alone.

## [0.2.1] — 2026-10-01

### Fixed

- `Halsby.md`'s `campaign: homebrew` tag was invisible to every script. `get_frontmatter` in `scripts/lib/common.py` only accepts a scalar line that ends immediately after its value — an inline `#` comment makes the whole line fail to match, so the field is **silently dropped** while still looking correct in the file and in Obsidian. The campaign-separation tag the comment was explaining was the thing the comment broke. Comments moved to full lines above their fields; `level: 4` now parses too.

### Added

- `meta/entity-creation.md` → Obsidian Frontmatter Rules: never put an inline `#` comment on a frontmatter scalar; put the note on its own full line above the field.

## [0.2.0] — 2026-10-01

### Added

- Sub-day timeline placement: optional `daypart` (`dawn|morning|midday|afternoon|evening|night|late`) and `order` (1-based intra-day sequence) sibling fields on events, so the beats a session mints spread across the day instead of stacking on one point. Contract in `meta/calendar-template.md`; inference rules in `meta/events.md`; `/recap` assigns both. Chronicle rows carry them as flag tokens (`daypart=evening order=3`).
- `daypart`/`order` support in `scripts/timeline-data.py` and the interactive renderer (`applySubDayOffsets` in `app/components/charts/_common/helpers/axis.ts`, windows in `calendar.ts`). The mermaid `/timeline` gantt stays day-granular and ignores both.
- Companion affinity: `affinity:` on the creature schema, and affinity scope widened to **PC↔creature-companion** (bi-directional). Backfilled on Bosco and Sergei Rubelgerd.
- Affinity band-crossing → timeline: a nudge that moves a pair into a new band is flagged as an automatic event-promotion candidate in `/recap` Phase 5.5.
- `## Party` roster on `scheduler/campaign/Homebrew Campaign.md`, which had none. All five PCs, with afflictions carried per the Session 28 seam ruling. The roster is the per-season source of truth for party membership; PC files keep only their debut-campaign link.

### Changed

- `/recap` now always sets `in_world_end_date` on the session record — without it the timeline plots the session by real-world `played_date` and it lands in the wrong era.
- `scripts/contribution-balance.py` derives its player list from `meta/players/` instead of a hardcoded four names, so adding a player no longer needs a script edit.

### Fixed

- `scripts/party-status.py` selected the campaign file **first alphabetically** rather than the one with `state: active`, so the active homebrew season read its party table out of the paused `Curse of Strahd.md`.
- The hardcoded player list in `scripts/contribution-balance.py` counted a fifth player's contributions but never rendered their row — 22 existing `contributed_by: kellan` entities had been invisible in the ledger.

## [0.1.0] — 2026-10-01

### Added

- Project versioning: `VERSION` anchor, this changelog, and bump rules in `meta/versioning.md`.
- `scripts/version-check.py` — flags when engine files changed since the last version bump.
- Session-start orientation: agents read `VERSION` + recent changelog entries to report what changed since they last worked here.

This is the engine baseline. Pre-`0.1.0` history is in git.
