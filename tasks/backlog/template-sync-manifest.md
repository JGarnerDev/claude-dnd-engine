---
type: task
summary: "Clean the .template-sync manifest: drop the deleted .ps1 entries, add their .py ports"
status: backlog
next_by: jeff
updated: 2026-12-05
---

# Clean the .template-sync manifest: drop the deleted .ps1 entries, add their .py ports

TODO item (⚪ Backlog). Who acts: 🤝 **Jeff** (engine QA).

`.template-sync` manifest lists deleted PowerShell scripts (`scripts/lib/common.ps1`, `scripts/timeline-data.ps1`, `scripts/timeline-gantt.ps1`, removed in the PS→Python migration) and omits their `.py` replacements. Manifest has drifted across every migration group; needs one cleanup sweep to drop the dangling `.ps1` entries and add the ported `.py` files. Surfaced reviewing PR #10 (2026-07-01). *Partially advanced 2026-10-01: `VERSION`, `CHANGELOG.md`, `meta/versioning.md` and `scripts/version-check.py` were added correctly as part of the semver merge — the pre-existing `.ps1` danglers are untouched.*
