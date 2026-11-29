# App navigation plan

Jeff picked this on 2026-11-28 from the [navigation mock-ups](https://claude.ai/artifact/WSbRJ8aiJWpuq7wS7Pt86C): option C (campaign hub and jump) with option B's Table and Players views.

## Why

The app grew as three separate pages (`index.html`, `session.html`, `player.html` under `app/pages/home/`), with no shared shell or router and linked only by header buttons. The React migration ported them 1:1 (`tasks/react-migration/PLAN.md`), so nobody ever planned the structure. Today:

- The campaign picker only scopes the World chart; the runner and player guide ignore it.
- Most of `data/`, `scheduler/`, `maps/` and `recaps/` has no page. Entities show only inside the runner's side panel.
- DM prep, DM at the table, players on phones, and looking back at the story all share one header.

## Target

- **Campaign home** (`/<campaign>/`): next session with Run and Recap buttons, open prep, party chips, a timeline preview, and codex counts.
- **Ctrl+K palette**, available everywhere: pages, PCs, every entity of the current campaign, and campaign switching. It is the main way to get around.
- **Entity pages** (`/<campaign>/<kind>/<slug>`): a generalised `session/EntityView.tsx`, with relations, appearances and a peek drawer that opens without leaving the current page (the runner's Panel behaviour, app-wide). A trail in the top bar replaces the Panel's Back stack.
- **Table view** (`/<campaign>/run`): today's runner, full screen. The app shell shrinks to nothing and the runner keeps its own header, search and panel.
- **Players view** (`/players/<pc>`): today's player guide, phone-first, with no DM chrome and no links into DM pages. Hiding DM-only content inside the data stays out of scope: that is backlog item 99.
- **Lenses**: the timeline (World and Campaign tracks), plus the sessions, mysteries, reputation and maps lists, reached from Home and the palette.

## Decisions

Settled by Jeff on 2026-11-28:

1. **One entry.** A single `index.html` single-page app; `session.html` and `player.html` go (no redirects, Jeff 2026-11-28). Vite's dev server already falls back to `index.html` for unknown paths.
2. **React Router 8** (`react-router`) does the routing. This is now a hub norm (`AGENTS.md`, Toolchain): any app with more than one page uses it.
3. **Campaign in the URL** (`/strahd/…`, `/northward/…`), so links and the browser back button carry the campaign. The slug comes from the campaign entity.
4. **The route picks the runner's session** (`/<campaign>/run/<n>`), and the session-data plugin serves any session on request. `$SESSION` stays as the default when no number is given.

## Phases

Each phase ships on its own, keeps the app working, and adds tests (Vitest and Testing Library, as the existing specs do).

1. **Shell, router, campaign context.** Done 0.121.0. `app/pages/home/shell/`: route table (`routes.tsx`), `CampaignContext`, and a thin top bar (crest, campaign select, Run session, Player guide). Campaign URL ids come from campaign names, not world slugs, since two campaigns share `homebrew` (`/curse-of-strahd`, `/redwater`, `/northward-pilgrimage`). Built on jeff-ui `Column`/`Box`/`Row`, not `AppShell` (its main area doesn't fill). The runner is already `/<campaign>/run` and the guides `/players`, both without the top bar. Trail and search slots wait for phases 3 and 4.
2. **Existing pages become routes.** Done 0.122.0. `/<campaign>` goes to `/<campaign>/timeline`; the tabs are `timeline` and `timeline/tracks`, pushed to history. The runner's route loader fetches `/__session?session=<n>` (no virtual module now; an unknown session is a 404 page), and its walk keeps the `session-runner:<folder>:v1` key (`shell/RunPage.spec.tsx`). Sessions aren't filtered by campaign: `/<any campaign>/run` runs the same default. `TimelineView` goes to `/<campaign>/timeline` (the World and Campaign tabs become `timeline` and `timeline/tracks`). The runner (already at `/<campaign>/run`) picks its session from the URL. The player guide goes to `/players/<pc>`. Done when: no feature is lost (the existing specs pass) and the runner looks as it does today.
3. **Ctrl+K palette.** Done 0.123.0. Also added a plain entity page at `/<campaign>/<kind>/<slug>` (the runner's `EntityView`, scrolling under the top bar) so a pick has somewhere to go; phase 4 builds on it. In jeff-ui, add `CommandPalette` (built on `Modal`, `SearchInput` and `List`, with keyboard navigation) and release it. In the engine, add a `virtual:entity-index` plugin that lists every entity's name, kind, campaign and path from frontmatter and hot-reloads on edits. Bodies keep loading through `/__entity`. The runner's `/` search stays as it is. Done when: any entity of the current campaign opens in two keystrokes plus its name.
4. **Entity pages, peek, trail.** Done 0.124.0. `EntityView` stays in `session/` (it leans on many session modules, and `Peeks` is runner-only: beats and scenes); the entity page feeds it a `SessionContext` whose `hrefFor` turns wikilinks into links. Trail logic is `shell/crumbs.ts`, the UI `shell/Trail.tsx`. Tested with a Sable, Lioness, Marlow walk (`shell/EntityPage.spec.tsx`). Planned: generalise `EntityView` and `Peeks` out of `session/` into `shell/entity/`. Wikilinks inside entity bodies become in-app links, and a plain click opens the peek drawer (jeff-ui `Drawer`). The trail keeps the last few pages. Done when: you can walk Sable, then the Golden Lioness, then House Marlow and back with both the trail and the browser back button.
5. **Campaign home.** Done 0.125.0. `scripts/campaign-home.py --world <tag>` (served as `/__home` by `campaign-home-plugin.ts`) reads planned sessions in `scheduler/sessions/`, the last played one with its `recap:` and `cliffhanger:` from `historian/sessions/` (not `recaps/`), the PCs, and TODO.md's Do soon section; the page is `shell/HomePage.tsx`, and the peek moved into `shell/PeekDrawer.tsx` for both pages. Limits: sessions and PCs carry only the world tag, so Redwater and Northward share one home, and untagged PCs show in every world's party. Layout (`shell/home.css`): a main column (one Sessions card with Next over Last, then Still open) and a 20rem party rail from 52rem wide; a phone stacks them. Still open (`shell/StillOpen.tsx`) shows the Do soon items one line each (number, who as badges, the bullet's bold headline, the rest muted), grouped in two columns when wide, with person chips, parked and FYI held back; reading task entities instead is [`tasks/home-open-items.md`](../home-open-items.md). Party rows link to `/players/<pc>`, the ones away last and faded. Done when: Home answers "what's next and what's still open" for each campaign.
6. **List pages.** Sessions, Mysteries and Reputation, reusing the runner's `Mysteries.tsx` and `Reputation.tsx` fed with campaign-wide data, and Maps and handouts from `maps/`. Add each to the palette's pages.

## Risks

- **The runner's state** lives in localStorage per session folder (`session/store.ts`, `usePanel.ts`). Moving the runner inside the shell must keep those keys, or a DM loses a half-walked session mid-game. Write a spec for it in phase 2.
- **The template.** The changes reach `claude-dnd-engine-template` through `/sync`. Keep the shell free of anything specific to Jeff's campaigns.
- **Collaborators** install jeff-ui pinned from GitHub Packages, so phase 3 needs a jeff-ui release and a version bump, not a local link.
- **Rule from AGENTS.md:** the app keeps near-zero CSS of its own. New chrome comes from jeff-ui components and tokens.
