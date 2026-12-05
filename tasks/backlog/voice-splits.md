---
type: task
summary: "Better voice splits on shared mics; --refs voiceprints in progress, blocked on the Session 30 answer key"
status: backlog
next_by: jeff
updated: 2026-12-05
---

# Better voice splits on shared mics; --refs voiceprints in progress, blocked on the Session 30 answer key

TODO item (⚪ Backlog). Who acts: 🤝 **Jeff** (engine).

**find a way to do better voice splits.** `diarize-track.py` failed on Session 30's three-way shared mic (Kellan, Miguel, Paul on Miguel's track): only 3 DM name anchors and 0 class-vocabulary hits, and a spot-check of 13 content-certain lines found 6 mislabeled, so the split was rejected (`recaps/audio/session-30/speakers.tsv`). Ideas to weigh: separate mics or Craig tracks per player when sitting together (cheapest, fixes it at the source); a short per-player voice-enrolment clip at session start to seed the clusters instead of naming them from DM anchors; a stronger diarizer (pyannote) for 3+ speakers. Until then, a shared mic means content-only attribution and a player who looks absent to `spotlight-balance.py`. **In progress 2026-10-26 (v0.47.0):** `diarize-track.py --refs` matches each line to voiceprints from the players' own solo tracks, and `scripts/diarize-bench.py` scores it on fake shared mics: confident-wrong 9% to 1% (session 29 mix) and 72% to 0.2% (session 28 mix). Blocked on the session 30 answer key below. Once it scores well, rerun sessions 27 and 30 with `--refs` and `transcribe.py`, retire the rejected session 30 note in its `speakers.tsv`, and close this item.
