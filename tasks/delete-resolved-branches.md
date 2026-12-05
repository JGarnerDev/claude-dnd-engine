---
type: task
summary: "Delete the resolved branches; outward-facing, so it waits on Jeff's word"
status: open
next_by: jeff
updated: 2026-12-05
---

# Delete the resolved branches; outward-facing, so it waits on Jeff's word

TODO item (New from the branch-merge pass (2026-10-01)). Who acts: 🤝 **Jeff**.

**delete the five resolved branches.** The 2026-10-01 merge pass triaged all five by file-scoped diff and everything worth keeping is on master; the branches are now pure clutter, but deleting a remote branch is outward-facing so it waits on your word. `feat/ashford-graduation` joins them — merged fast-forward into master on 2026-10-01 and deleted locally in the same pass; it was never pushed, so there is no remote copy to clean up. The five: `kellan_renaming` (plus the stale *local* copy of the same name), `feat/exotic-mounts`, `feat/calenmere-jeff-regions`, `region/calenmere-basin`, `feat/redwater-act1-graduation`, `timeline-subday-binding`. `timeline-subday-binding` is no longer needed: master removed the HTML-shell route itself in 0.74.0 (the old item 55). The other 14 remote branches are already ancestors of master and are safe to delete at any time.
