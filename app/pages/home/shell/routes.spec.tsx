// @vitest-environment happy-dom
import { describe, it, expect, afterEach } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, data, RouterProvider, useLoaderData, useParams } from "react-router";
import { campaignsOf, type Campaign } from "./campaigns.js";
import { appRoutes, type Pages } from "./routes.js";

// Stand-in pages: the real ones read virtual data modules.
// The runner stub's loader knows sessions 1 and 9; the timeline stub shows its
// tab and flips it.
const pages: Pages = {
  Timeline: ({ world, view, onView }) => (
    <button data-testid="home" onClick={() => onView(view === "world" ? "tracks" : "world")}>
      {`home:${world ?? "all"}:${view}`}
    </button>
  ),
  run: async () => ({
    loader: ({ params }) => {
      if (params.session && !["1", "9"].includes(params.session))
        throw data("none", { status: 404 });
      return params.session ?? "default";
    },
    Component: () => <p data-testid="run">runner:{String(useLoaderData())}</p>,
  }),
  players: async () => ({
    Component: () => <p data-testid="players">guides:{useParams().pc ?? "first"}</p>,
  }),
};

const CAMPAIGNS = campaignsOf({
  calendar: null,
  events: [],
  campaigns: [
    { slug: "strahd", label: "Curse of Strahd", active: false },
    { slug: "homebrew", label: "Redwater", active: false },
    { slug: "homebrew", label: "The Northward Pilgrimage", active: true },
  ],
});

function open(url: string, campaigns: Campaign[] = CAMPAIGNS) {
  const router = createMemoryRouter(appRoutes(campaigns, pages), { initialEntries: [url] });
  render(<RouterProvider router={router} />);
  return router;
}
const where = (router: ReturnType<typeof open>) => {
  const { pathname, search, hash } = router.state.location;
  return pathname + search + hash;
};

afterEach(cleanup);

describe("app routes", () => {
  it("sends / to the active campaign's timeline", async () => {
    const router = open("/");
    expect(await screen.findByTestId("home")).toHaveProperty("textContent", "home:homebrew:world");
    expect(where(router)).toBe("/northward-pilgrimage/timeline");
  });

  it("sends a campaign's bare URL to its timeline", async () => {
    const router = open("/redwater");
    await screen.findByTestId("home");
    expect(where(router)).toBe("/redwater/timeline");
  });

  it("scopes each campaign's timeline by its world", async () => {
    open("/curse-of-strahd/timeline");
    expect((await screen.findByTestId("home")).textContent).toBe("home:strahd:world");
  });

  it("keeps the timeline tab in the URL", async () => {
    const router = open("/redwater/timeline/tracks");
    const home = await screen.findByTestId("home");
    expect(home.textContent).toBe("home:homebrew:tracks");
    act(() => {
      fireEvent.click(home);
    });
    expect(where(router)).toBe("/redwater/timeline");
    expect(screen.getByTestId("home").textContent).toBe("home:homebrew:world");
    act(() => {
      fireEvent.click(screen.getByTestId("home"));
    });
    expect(where(router)).toBe("/redwater/timeline/tracks");
    act(() => {
      void router.navigate(-1);
    });
    expect((await screen.findByTestId("home")).textContent).toBe("home:homebrew:world");
  });

  it("picks the runner's session from the URL", async () => {
    open("/redwater/run/9");
    expect((await screen.findByTestId("run")).textContent).toBe("runner:9");
  });

  it("runs the default session with none in the URL", async () => {
    open("/redwater/run");
    expect((await screen.findByTestId("run")).textContent).toBe("runner:default");
  });

  it("shows not-found for a session that doesn't exist", async () => {
    open("/redwater/run/77");
    expect(await screen.findByText(/No page here/)).toBeTruthy();
  });

  it("names the player guide's PC in the URL", async () => {
    open("/players/iggy");
    expect((await screen.findByTestId("players")).textContent).toBe("guides:iggy");
  });

  it("gives the runner and the guides no top bar", async () => {
    open("/redwater/run");
    await screen.findByTestId("run");
    expect(document.querySelector(".shell-topbar")).toBeNull();
  });

  it("switching campaign changes the URL and keeps the page", async () => {
    const router = open("/curse-of-strahd/timeline");
    await screen.findByTestId("home");
    const pick = document.querySelector<HTMLSelectElement>(".shell-campaign-select")!;
    expect([...pick.options].map((o) => o.textContent)).toEqual([
      "Curse of Strahd",
      "Redwater",
      "The Northward Pilgrimage",
    ]);
    expect(pick.value).toBe("curse-of-strahd");
    act(() => {
      fireEvent.change(pick, { target: { value: "redwater" } });
    });
    expect(where(router)).toBe("/redwater/timeline");
    expect((await screen.findByTestId("home")).textContent).toBe("home:homebrew:world");
  });

  it("links the top bar to the runner and the guides", async () => {
    const router = open("/redwater/timeline");
    await screen.findByTestId("home");
    fireEvent.click(screen.getByText("Run session"));
    await screen.findByTestId("run");
    expect(where(router)).toBe("/redwater/run");
  });

  it("shows a not-found page, listing campaigns, for an unknown campaign", async () => {
    open("/no-such-campaign");
    expect(await screen.findByText(/No page here/)).toBeTruthy();
    expect(screen.getByText("Redwater").getAttribute("href")).toBe("/redwater/timeline");
  });

  it("routes a graph with no campaigns under the stand-in, with no switcher", async () => {
    const router = open("/", campaignsOf(null));
    expect((await screen.findByTestId("home")).textContent).toBe("home:all:world");
    expect(where(router)).toBe("/campaign/timeline");
    expect(document.querySelector(".shell-campaign-select")).toBeNull();
  });
});
