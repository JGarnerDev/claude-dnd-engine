// @vitest-environment happy-dom
import { describe, it, expect, afterEach } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { campaignsOf, type Campaign } from "./campaigns.js";
import { appRoutes, type Pages } from "./routes.js";

// Stand-in pages: the real ones read virtual data modules.
const pages: Pages = {
  Home: ({ world }) => <p data-testid="home">home:{world ?? "all"}</p>,
  run: async () => ({ Component: () => <p data-testid="run">runner</p> }),
  players: async () => ({ Component: () => <p data-testid="players">guides</p> }),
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
  it("sends / to the active campaign's home", async () => {
    const router = open("/");
    expect(await screen.findByTestId("home")).toHaveProperty("textContent", "home:homebrew");
    expect(where(router)).toBe("/northward-pilgrimage");
  });

  it("scopes each campaign's home by its world", async () => {
    open("/curse-of-strahd");
    expect((await screen.findByTestId("home")).textContent).toBe("home:strahd");
  });

  it("gives the runner and the guides no top bar", async () => {
    open("/redwater/run");
    await screen.findByTestId("run");
    expect(document.querySelector(".shell-topbar")).toBeNull();
  });

  it("switching campaign changes the URL and keeps the page", async () => {
    const router = open("/curse-of-strahd");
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
    expect(where(router)).toBe("/redwater");
    expect((await screen.findByTestId("home")).textContent).toBe("home:homebrew");
  });

  it("links the top bar to the runner and the guides", async () => {
    const router = open("/redwater");
    await screen.findByTestId("home");
    fireEvent.click(screen.getByText("Run session"));
    await screen.findByTestId("run");
    expect(where(router)).toBe("/redwater/run");
  });

  it("shows a not-found page, listing campaigns, for an unknown campaign", async () => {
    open("/no-such-campaign");
    expect(await screen.findByText(/No page here/)).toBeTruthy();
    expect(screen.getByText("Redwater").getAttribute("href")).toBe("/redwater");
  });

  it("routes a graph with no campaigns under the stand-in, with no switcher", async () => {
    const router = open("/", campaignsOf(null));
    expect((await screen.findByTestId("home")).textContent).toBe("home:all");
    expect(where(router)).toBe("/campaign");
    expect(document.querySelector(".shell-campaign-select")).toBeNull();
  });
});
