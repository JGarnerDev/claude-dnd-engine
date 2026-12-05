---
type: task
summary: "Finish the lived-time timeline: confirm the sync rule, check Aethryn's ruler, label overlap"
status: backlog
next_by: jeff
updated: 2026-12-05
---

# Finish the lived-time timeline: confirm the sync rule, check Aethryn's ruler, label overlap

TODO item (⚪ Backlog). Who acts: 🤝 **Jeff** (engine).

**finish the lived-time timeline (v0.49.0).** Both views now run on the party's lived time with one ruler row per world, synced at the crossing. Left to settle: (1) **confirm the sync rule.** The engine assumes a day passes at the same rate in every world, so each world is synced once, at the first crossing into it, and a return to Barovia keeps that alignment. If time should run differently between worlds (or the Mists skip time), the sync needs a per-crossing anchor instead. (2) **check Aethryn's ruler.** `meta/calendar-homebrew.md` now exists (12 positional 30-day blocks labelled I–XII) and the Ashford beats carry real days (`6743-05-20`/`-21`); confirm the row reads well. (3) **ruler labels at high zoom.** Overlapping labels are now dropped by an estimated width (no DOM measuring); worth a look at the table on a real screen, especially with long month names.
