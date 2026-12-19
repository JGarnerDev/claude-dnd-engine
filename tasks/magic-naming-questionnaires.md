---
type: task
summary: "Create the world magic and world naming question sets; naming-status.py errors until the naming set exists"
status: open
next_by: jeff
ask: 'Want me to write the world magic and naming question sets for you to answer?'
updated: 2026-12-19
---

# Create the world magic and world naming question sets; naming-status.py errors until the naming set exists

TODO item (🟡 Waiting on Jeff's calls). Who acts: 🤝 **Jeff**.

two question sets the campaign file expects were never created: **world magic** and **world naming**. The magic lore doc waits on the first. The naming set is still absent at `questionnaires/world/naming/world-naming.md`, so `scripts/naming-status.py` keeps erroring out — but it no longer blocks the world entity: the world was named **Aethryn** directly with the DM on 2026-10-01, the entity is renamed and `state: stable`, and what the questionnaire still owes is the *remaining* naming work (regions, factions, the provisional map labels in `data/routes/`). *(The per-player naming sheets and the exotic-mounts sheet are dropped — `questionnaires/` no longer splits by player.)*
