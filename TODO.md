# TODO

Open work for the engine and the table, one line per item, each linking its notes in `tasks/` (backlog notes in `tasks/backlog/`). Claude keeps `## Engine` and **Next** current; `/todo` maintains the table-prep sections below it.

> **Maintenance rule: open items only.** One line per item: what to do and its status, then a link to its notes. Detail, history and sub-points go in the notes file, never here. When an item is done, **delete its line and its notes file**; do not mark it ✅. Completion detail belongs in git history, `CHANGELOG.md`, or the historian record. If a surviving item references a deleted one by number, rewrite the reference to name the thing instead. Leave the number gaps where items were deleted: a full `/todo` regeneration renumbers; nothing else should.

**Next:** Ben's run: settle Tyler's bridge (item 71). Engine: Jeff sends the collaborators the link-quoting note.

## Engine

- [ ] Tell the collaborators about the frontmatter link-quoting rule (Jeff): [`tasks/schema-migration/TODO.md`](tasks/schema-migration/TODO.md)
- [ ] Give every collaborator who runs the app read access to `JGarnerDev/jeff-ui-project` (Jeff): [`tasks/react-migration/TODO.md`](tasks/react-migration/TODO.md)
- [ ] Home's Still open reads task entities by world instead of parsing TODO.md (`notes-kit tasks` is in the engine now): [`tasks/home-open-items.md`](tasks/home-open-items.md)
- [ ] Player site (static timeline and guides, no DM material), live and public; Ben checks his campaign (item 108): [`tasks/player-site.md`](tasks/player-site.md)

## Table prep

**Who acts:**

- 🤖 — Claude can do it now (name the command)
- 🙋 — needs a human (creative call, manual work outside the engine)
- 🤝 — joint: Claude drafts/runs, the owner decides or approves
- ⚪ — FYI only, no action needed right now
- ❓ — owner unclear

**Scope:** The Northward Pilgrimage (homebrew). Ben is DM; Jeff and Kellan are players. Ben sets his regions; world-building outside them stays Jeff's.

**Background** (the season swap, the four rulings of 2026-10-01, Session 28's changed opening, Act 1's design): [`docs/homebrew-season-background.md`](docs/homebrew-season-background.md).

## 🔴 Do soon

Ordered for the first homebrew session (game night Tuesday 2026-10-06). Top items block the ones below them.

### Ben's run — handed over 2026-11-25

Read `scheduler/campaign/_handover.md` first.

- **113.** 🙋 **Ben** — **Session 37 review and recap:** Jeff ingested S37 player-safe; check the DM-side timestamps, update your trackers and run `/recap` (after S36): [notes](tasks/session-37-ben-review.md)
- **114.** 🙋 **Ben** — **Session 38 review and recap:** Jeff ingested S38 player-safe; check the DM-side timestamps, update your trackers and run `/recap` (after S36 and S37): [notes](tasks/session-38-ben-review.md)
- **108.** 🙋 **Ben** — **Player site check:** look over The Northward Pilgrimage's timeline on the live, public player site; fix any wrongly tagged event in its frontmatter: [notes](tasks/player-site-ben-review.md)
- **107.** 🙋 **Ben** — **Session 36 review and recap:** Jeff ingested S36 player-safe; check the DM-side timestamps, update your trackers and run `/recap`: [notes](tasks/session-36-ben-review.md)
- **71.** 🤝 **Ben + Tyler** — **Shaw's letter and reward:** Tyler's [[Shaw Proudfoot]] bridges Jeff's run into Ben's; the letter's text and reward, the Bane-canon flag and the chain shirt are still open: [notes](tasks/tyler-bridge.md)
- **88.** 🤝 **Ben + Kellan** — **Shadowless Spear sheet:** write Kellan the Shadowless Spear item sheet and move the item to the historian before Halsby's next fight: [notes](tasks/shadowless-spear.md)
- **97.** 🙋 **Ben → Kellan, Paul, Miguel** — **Ask about PC arcs:** ask Kellan, Paul and Miguel what they want for Halsby, Luci and Odibli; their PC arcs are guesses until then: [notes](tasks/player-intent-three-pcs.md)
- **76.** 🙋 **Ben** — **Heat-score antagonist slates:** heat-score the PC antagonist slates in `spitball/unassigned/`; Odibli, Luci and Halsby's slates are still to come: [notes](tasks/antagonist-slates.md)
- **57.** 🙋 **Ben** — **Halsby's race and background:** fill Halsby's race and background (still TBD) when Kellan has them: [notes](tasks/halsby-sheet.md)
- **36.** 🤝 **Ben** — **Skill Challenge DCs:** `meta/difficulty.md`'s five Skill Challenge DC cells are empty. S2's four-stage pursuit needs them; Session 1 does not.
- **74.** 🤝 **Ben** — **Party power level:** fill the Party Profile power level in `meta/difficulty.md`; encounters may run soft without it: [notes](tasks/party-power-level.md)
- **98.** 🙋 **Ben** — **Ben's Working with notes:** fill the `## Working with` section of `meta/players/Ben.md`: [notes](tasks/ben-working-with.md)

### Session 35 carry-over — open prep from its `_tasks.md` (recap 2026-11-25)

- **103.** 🙋 **Jeff** — **Inkarnate overviews:** build the two Inkarnate overviews: Ashford town and Silas's road sketch ([drafts](https://claude.ai/artifact/SiHSwtLPKVrimhgEyZWUx1)): [notes](tasks/ashford-silas-overviews.md)
- **104.** 🤝 **Jeff** (parked with Redwater) — **Lioness upgrade costs:** check the Lioness upgrade gold and material costs in `handouts/while-away.html` before the build is played: [notes](tasks/lioness-upgrade-costs.md)

### Session 34 prep — cards and the region map

Card style to match: `scheduler/sessions/Session 33 The Red Trail/handouts/` (the Spear and the Earshot Crystals cards). Each one goes out only at its moment, never at the start of the session.

- **94.** 🤝 **Jeff** (parked with Redwater) — **Stake terms card:** stake terms card for the party, handed out at Sable's bigger-share talk: [notes](tasks/stake-terms-card.md)
- **95.** 🙋 **Jeff** — **Fog-of-war region map:** Roll20 region map with fog of war, revealed as the party travels ([drafts](https://claude.ai/artifact/SiHSwtLPKVrimhgEyZWUx1)): [notes](tasks/fog-of-war-map.md)

### Rulings — one pin left open

- **4.** 🤝 **Jeff + the group** (parked with Redwater) — **Central conflict pin:** **PINNED:** reconcile the campaign's `central_conflict` (Whatwill) with Act 1's Cael–Marlow feud; don't edit it before the group talks: [notes](tasks/central-conflict-pin.md)
- **4b.** ⚪ **anyone** (FYI) — **Season-length vote:** Kellan's season-length vote never happened; worth saying at the table: [notes](tasks/season-length-vote.md)

### Build — needed at the table

- **6.** ⚪ **anyone** (FYI) — **Raid roster holds:** the raid roster needs no retune: five PCs at level 4 is what it assumes: [notes](tasks/raid-roster.md)
- **8.** 🙋 **Jeff** — **Golden Lioness battlemap:** build the Golden Lioness battlemap in Roll20, interior plus the exterior yard ([drafts](https://claude.ai/artifact/SiHSwtLPKVrimhgEyZWUx1)): [notes](tasks/lioness-battlemap.md)
- **9.** 🙋 **Jeff** — **Ashford town map:** build the Ashford town overview map; the post-battle town tour is beat 5 of the session. Drafts: [Calenmere map work](https://claude.ai/artifact/SiHSwtLPKVrimhgEyZWUx1).
- **11.** 🤝 **Jeff** (parked with Redwater) — **Base-building card:** put the base-building proposition on a readable card so Sable's offer lands concrete: [notes](tasks/base-building-card.md)

### Graduation — one step left

The entity spine and the act document are both in the engine. What remains is the mission and the session plan.

- **18.** 🙋 **Jeff** (parked with Redwater) — **Roll20 tokens:** Roll20 asset prep: tokens for 5–6 bandits and the named NPCs. Party tokens are already in place.
- **20.** 🤝 **Jeff** (nearly done) — **PC backstory passes:** PC backstory passes nearly done; only Halsby's appearance is left: [notes](tasks/pc-backstory-passes.md)

### New from the branch-merge pass (2026-10-01)

- **54.** 🤝 **Jeff** — **Delete resolved branches:** delete the resolved branches; outward-facing, so it waits on Jeff's word: [notes](tasks/delete-resolved-branches.md)
- **56.** 🤖 **Claude** — **Backfill historian dayparts:** backfill `daypart` + `order` on 23 historian events; Claude proposes a confirm-list: [notes](tasks/backfill-daypart.md)
- **63.** ⚪ **anyone** (FYI) — **Naming hazards:** Sah and Shar are different gods one letter apart; Halsby's `source_session` forms no graph edge: [notes](tasks/naming-hazards.md)
- **65.** ⚪ **anyone** (FYI) — **Session-state act list:** `session-state.py` lists acts from both campaigns; fix before the act count grows: [notes](tasks/session-state-acts.md)

## 🟡 Waiting on Jeff's calls

- **90.** 🤝 **Jeff + Miguel** — optionally ask Miguel for his two calendar files: [notes](tasks/miguel-calendar-files.md)

These were handed to players; they're Jeff's now. Nothing outside is blocked on anyone else.

- **22.** 🤝 **Jeff** — answer the religion questions (19 open, 5 required); the religion lore doc waits on them: [notes](tasks/religion-questions.md)
- **23.** 🤝 **Jeff** — answer the rest of the history questions (22 open, 5 required); `data/lore/history.md` waits on them: [notes](tasks/history-questions.md)
- **24.** 🤝 **Jeff** — answer the Struck Side / Arc Side questions (12 open, 6 required): [notes](tasks/struck-arc-questions.md)
- **25.** 🤝 **Jeff** — answer the Whatwill timeline dating (14 open) and two calendar side questions: [notes](tasks/whatwill-timeline-questions.md)
- **26.** 🤝 **Jeff** — create the world magic and world naming question sets; `naming-status.py` errors until the naming set exists: [notes](tasks/magic-naming-questionnaires.md)

## 🟢 Stale records to correct

- **30.** ⚪ **anyone** (FYI) — `topics/the-unhoming.md` is a dead-letter design doc; don't plan off it: [notes](tasks/unhoming-dead-letter.md)
- **31.** ⚪ **anyone** (FYI) — the Unhoming's cross-DM flag is dissolved; Kellan's live constraint is the three seeds: [notes](tasks/unhoming-cross-dm-flag.md)
- **32.** ⚪ **anyone** (FYI) — the Barovia-side hag's-lair crossing map is permanently struck. The crossing happened on screen at the winery; there is no scene left to build.

## Backlog

- **105.** 🙋 **Jeff** — re-ingest Iggy's Roll20 sheet (on file: Paladin 1; now Bard 3 / Paladin 2): [notes](tasks/backlog/iggy-sheet.md)
- **109.** 🙋 **Jeff** — re-ingest Halsby's Roll20 sheet (on file: level-4 values (slots 4/3, 4 sorcery points, HP 26, 4d6 hit dice); now Sorcerer 5): [notes](tasks/backlog/halsby-sheet.md)
- **110.** 🙋 **Jeff** — re-ingest Odibli's Roll20 sheet (on file: level-4 values (slots 4/3, HP 22, 4d6 hit dice, DC 15 / +7); now Wizard 5): [notes](tasks/backlog/odibli-sheet.md)
- **111.** 🙋 **Jeff** — re-ingest Luci's Roll20 sheet (on file: Monk 2 / Warlock 1 / Transcendent 1 (four levels); now Monk 3 (Sun Soul) / Warlock 1 / Transcendent 1): [notes](tasks/backlog/luci-sheet.md)
- **101.** 🤝 **Jeff** (engine) — a quick way for Claude to read the live Roll20 character sheets: [notes](tasks/backlog/roll20-sheet-reader.md)
- **89.** 🤝 **Jeff** (engine) — give each PC's reputation enough detail for NPCs to bring it up in dialogue: [notes](tasks/backlog/reputation-dialogue.md)
- **34.** 🤝 **Jeff** — nine map regions still need /region detailing passes (western Struck Side, Caldera's Brace, Kethara, Greywood, The Reach, northern and southwestern waters, the sky layer); Continent C also needs naming before The Ashwall's region link resolves: [notes](tasks/backlog/region-passes.md)
- **35.** 🙋 **Jeff** — build the Stonemarch/Duskwater regional map in Inkarnate (the Session 2 pursuit route) ([drafts](https://claude.ai/artifact/SiHSwtLPKVrimhgEyZWUx1)): [notes](tasks/backlog/stonemarch-duskwater-map.md)
- **67.** 🙋 **Jeff** — label the rivers and Orrend in Inkarnate in one export, then re-export ([drafts](https://claude.ai/artifact/SiHSwtLPKVrimhgEyZWUx1)): [notes](tasks/backlog/river-labels.md)
- **68.** 🤝 **Jeff** — place Ashford on the world grid at the Calenmere `/region` pass ([drafts](https://claude.ai/artifact/SiHSwtLPKVrimhgEyZWUx1)): [notes](tasks/backlog/place-ashford.md)
- **37.** 🤝 **Jeff** — [[Tassad]] (the tri-tower and suspended saucer complex) is referenced as the Templar Triumvirate's seat but has no location entity; spawn one when a region hosts it.
- **69.** 🙋 **Jeff** — send MacLeod the cameo questionnaire before the Tassad crusade beat: [notes](tasks/backlog/macleod-player-file.md)
- **82.** 🤝 **Jeff** (parked with Redwater) — decide the two party secrets (Odibli + Halsby + Dip; Luci + Iggy): [notes](tasks/backlog/party-secrets.md)
- **99.** 🤝 **Jeff + Ben** (engine) — a private channel for player content only the active DM sees: [notes](tasks/backlog/private-player-content.md)
- **77.** 🤝 **Jeff** (engine) — better voice splits on shared mics; `--refs` voiceprints in progress, blocked on the Session 30 answer key: [notes](tasks/backlog/voice-splits.md)
- **78.** 🤝 **Jeff** (parked with Redwater) — Odibli's pull and his wariness of the Lioness hearth, to be settled in play: [notes](tasks/backlog/odibli-pull.md)
- **79.** 🤝 **Kellan → Jeff** (parked with Redwater) — Kellan does Halsby's backstory homework, then Jeff writes a handout of what Halsby knows: [notes](tasks/backlog/halsby-regional-knowledge.md)
- **38.** 🙋 **Jeff** — worldmap labels: name the Struck/Arc Side hemispheres and add a compass rose (skip the hemisphere labels if they should be player discovery). Drafts: [Calenmere map work](https://claude.ai/artifact/SiHSwtLPKVrimhgEyZWUx1).
- **39.** 🙋 **Jeff** — [[The Templar Triumvirate]]'s three tower-guilds (marble, onyx, malachite) have no school portfolios assigned; the faction reads as generic until each tower gets its limited set of magic schools.
- **40.** 🙋 **Jeff** — [[Grand Archon]] exists only as a titled seat, with no name, race, personality, or sheet; fill the person when the office matters at the table.
- **41.** 🙋 **Jeff** — does the Caldera need an island rim, or does it sit on an existing landmass?
- **42.** 🙋 **Jeff** — the Ben, Jeff, Miguel and Paul player files in `meta/players/` are still blank templates: [notes](tasks/backlog/player-files-blank.md)
- **43.** 🙋 **The party** — the group is still "The Party"; get them to pick a name: [notes](tasks/backlog/party-name.md)
- **44.** 🤝 **Jeff** (engine QA) — clean the `.template-sync` manifest: drop the deleted `.ps1` entries, add their `.py` ports: [notes](tasks/backlog/template-sync-manifest.md)
- **45.** ⚪ **anyone** (FYI) — the geography and magic lore docs are drafted but unfinished; calendar, history, and religion are blank pending items 22–23 and 26.
- **46.** ⚪ **anyone** (FYI) — 15 broken cross-references, all placeholder geography names: [notes](tasks/backlog/broken-refs.md)
- **47.** ⚪ **anyone** (FYI) — 15 group design ideas are on the wishlist and none have been used yet; worth a skim when shaping Act 1.
- **48.** ⚪ **anyone** (FYI) — the Davian seed debt and six Barovian threads wait for the Strahd season: [notes](tasks/backlog/barovia-threads.md)
- **49.** 🤝 **Jeff** (engine QA) — the old `.git/hooks/pre-commit` never runs; fold its check into `.githooks/pre-commit` or delete it: [notes](tasks/backlog/dead-precommit-hook.md)
- **87.** 🤝 **Jeff** (engine) — finish the lived-time timeline: confirm the sync rule, check Aethryn's ruler, label overlap: [notes](tasks/backlog/lived-time-timeline.md)
- **106.** 🙋 **Jeff** (optional) — put the nation names on the political overlay; `calenmere-political.png` is a local coloured overlay, not an Inkarnate export.
- **83.** 🙋 **Jeff + the group** — fill the example passages in `meta/prose-style.md`: [notes](tasks/backlog/prose-style-examples.md)
- **112.** 🤝 **Jeff** (engine) — template genericize leftovers: make the sky model config-driven; genericize example names when touching those files: [notes](tasks/backlog/template-genericize-leftovers.md)
