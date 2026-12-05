---
type: task
summary: "The old .git/hooks/pre-commit never runs; fold its check into .githooks/pre-commit or delete it"
status: backlog
next_by: jeff
updated: 2026-12-05
---

# The old .git/hooks/pre-commit never runs; fold its check into .githooks/pre-commit or delete it

TODO item (⚪ Backlog). Who acts: 🤝 **Jeff** (engine QA).

`.git/hooks/pre-commit` holds an old mixed-commit warning hook (engine vs. campaign files staged together) that never runs: `core.hooksPath` points at `.githooks`, so the Markdown auto-fix hook runs instead. Either fold the mixed-commit check into `.githooks/pre-commit` so the guard works again, or delete the dead file so it stops looking active. Surfaced 2026-09-30 while checking why the dashboard's numbering was at risk.
