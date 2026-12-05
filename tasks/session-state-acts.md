---
type: task
summary: "FYI: session-state.py lists acts from both campaigns; fix before the act count grows"
status: open
next_by: anyone
updated: 2026-12-05
---

# Session-state.py lists acts from both campaigns; fix before the act count grows

TODO item (New from the branch-merge pass (2026-10-01)). Who acts: ⚪ **anyone** (FYI).

**`session-state.py` lists acts from both campaigns.** It globs `scheduler/acts/` and prints every act without filtering on the `campaign:` field, so the Strahd stand-in `Act 1 - Placeholder` now shows up beside the live `Act 1 - The Hearth at Ashford`. Harmless while there are two acts and one says "stand-in" in its description, and a real fix means deciding how to match a `campaign: [[Redwater]]` wikilink against the active campaign's name — worth doing before the act count grows. The sibling bug in the same script (party table read from the paused campaign) was fixed 2026-10-01.
