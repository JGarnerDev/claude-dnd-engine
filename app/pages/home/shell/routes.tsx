// The app's route table. Every DM page sits under its campaign:
//
//   /                    -> /<default campaign>
//   /<campaign>          the campaign home (the timeline), under the top bar
//   /<campaign>/run      the Table view: the session runner, full screen
//   /players             the Players view: the player guides, no DM chrome
//
// Pages come in through `pages`, so tests can route without the virtual data
// modules the real pages import.

import type { ComponentType } from "react";
import { Box, Column, EmptyState } from "jeff-ui";
import { Navigate, Outlet, useParams, type RouteObject } from "react-router";
import { type Campaign, defaultCampaign } from "./campaigns.js";
import { CampaignContext, useCampaign } from "./CampaignContext.js";
import { RouteLink } from "./RouteLink.js";
import { TopBar } from "./TopBar.js";

type LazyPage = () => Promise<{ Component: ComponentType }>;

export interface Pages {
  // The campaign home, scoped to the campaign's world.
  Home: ComponentType<{ world: string | null }>;
  run: LazyPage;
  players: LazyPage;
}

export function appRoutes(campaigns: Campaign[], pages: Pages): RouteObject[] {
  return [
    { path: "/", element: <Navigate replace to={`/${defaultCampaign(campaigns).id}`} /> },
    { path: "/players", lazy: pages.players },
    {
      path: "/:campaign",
      element: <CampaignRoute campaigns={campaigns} />,
      children: [
        {
          element: <DmLayout />,
          children: [{ index: true, element: <HomePage Home={pages.Home} /> }],
        },
        { path: "run", lazy: pages.run },
        { path: "*", element: <NotFound campaigns={campaigns} /> },
      ],
    },
    { path: "*", element: <NotFound campaigns={campaigns} /> },
  ];
}

function CampaignRoute({ campaigns }: { campaigns: Campaign[] }) {
  const { campaign: id } = useParams();
  const current = campaigns.find((c) => c.id === id);
  if (!current) return <NotFound campaigns={campaigns} />;
  return (
    <CampaignContext value={{ campaigns, current }}>
      <Outlet />
    </CampaignContext>
  );
}

// The DM pages: the top bar over a page that fills the rest of the window.
function DmLayout() {
  return (
    <Column fill className="shell-layout">
      <Box padding={3} className="shell-header">
        <TopBar />
      </Box>
      <Column grow className="shell-page">
        <Outlet />
      </Column>
    </Column>
  );
}

function HomePage({ Home }: { Home: Pages["Home"] }) {
  const { current } = useCampaign();
  return (
    <>
      <title>{`${current.label} · Campaign`}</title>
      <Home world={current.world} />
    </>
  );
}

function NotFound({ campaigns }: { campaigns: Campaign[] }) {
  return (
    <Box padding={4} className="shell-not-found">
      <title>Not found</title>
      <EmptyState
        action={
          <Column gap={1}>
            {campaigns.map((c) => (
              <RouteLink key={c.id} to={`/${c.id}`} variant="nav">
                {c.label}
              </RouteLink>
            ))}
            <RouteLink to="/players" variant="nav">
              Player guide
            </RouteLink>
          </Column>
        }
      >
        No page here. Pick a campaign:
      </EmptyState>
    </Box>
  );
}
