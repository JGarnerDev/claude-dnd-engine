// Entry for the DM pages: one app, routed by shell/routes.tsx, over the live
// campaign graph (virtual:campaign-data, backed by the Python extractor). The
// runner and the player guides load their own data when first opened.

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import "jeff-ui/tokens.css";
import "jeff-ui/base.css";
import data from "virtual:campaign-data";
import { TimelineView } from "../TimelineView.js";
import { campaignsOf } from "./campaigns.js";
import { appRoutes, type Pages } from "./routes.js";

const pages: Pages = {
  Home: ({ world }) => <TimelineView data={data} world={world} />,
  run: () => import("./RunPage.js"),
  players: () => import("./PlayersPage.js"),
};

const router = createBrowserRouter(appRoutes(campaignsOf(data), pages));

const root = document.getElementById("app");
if (root)
  createRoot(root).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
