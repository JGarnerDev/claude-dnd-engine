// View switcher: a World | Campaign toggle over the same data. World is the
// single-axis timeline; Campaign is the swimlane multi-track layout. The header
// carries the view tabs (left) and the actions (right): Save · Load and the
// settings gear, which hosts the active chart's controls so the chart takes the
// full height below.
//
// `world` scopes the World view to one campaign's beats (plus agnostic ones);
// the app shell passes the world of the campaign in the URL. The Campaign view
// always spans every campaign the party is in.

import { useRef, useState } from "react";
import { Box, Column, Row, Tabs } from "jeff-ui";
import { Timeline } from "../../components/charts/timeline/Timeline.js";
import { Swimlane } from "../../components/charts/swimlane/Swimlane.js";
import type { ChartHandle } from "../../components/charts/_common/ChartSettings.js";
import { SavedViews } from "../../components/charts/_common/SavedViews.js";
import { TimelineEmpty } from "./TimelineEmpty.js";
import { campaignScope } from "./scope.js";
import type { ChartState, TimelineData } from "../../components/charts/_common/types.js";

export type View = "world" | "tracks";

// What the chart area shows. Every change bumps `key`, which rebuilds the chart
// from scratch, so a loaded view applies as initial state at render.
interface Shown {
  view: View;
  initialState?: ChartState;
  key: number;
}

const TABS = [
  { value: "world", label: "World" },
  { value: "tracks", label: "Campaign" },
] as const;

export interface TimelineViewProps {
  data: TimelineData | null;
  initial?: View;
  // The beat tag to scope the World view by; null shows every beat. Left out,
  // it is the active campaign's (or the first campaign's) world.
  world?: string | null;
}

export function TimelineView({ data, initial = "world", world }: TimelineViewProps) {
  if (!data || !Array.isArray(data.events) || data.events.length === 0) return <TimelineEmpty />;
  return <ChartHost data={data} initial={initial} world={world} />;
}

function ChartHost({
  data,
  initial,
  world,
}: {
  data: TimelineData;
  initial: View;
  world?: string | null;
}) {
  const scope = campaignScope(data);
  const campaign = world === undefined ? scope.initial : world;
  const [shown, setShown] = useState<Shown>({ view: initial, key: 0 });
  // Where the active chart portals its settings gear and panel.
  const [settingsSlot, setSettingsSlot] = useState<HTMLElement | null>(null);
  const api = useRef<ChartHandle>(null);

  const show = (view: View, initialState?: ChartState) =>
    setShown((s) => ({ view, initialState, key: s.key + 1 }));
  const viewData = shown.view === "world" ? scope.scoped(campaign) : data;
  const Chart = shown.view === "world" ? Timeline : Swimlane;

  return (
    <Column fill className="chart-viewhost">
      <Box padding={3}>
        <Row justify="between" align="center" className="chart-headerbar">
          <Tabs
            label="Views"
            items={TABS}
            selected={shown.view}
            onPick={(v) => v && show(v)}
            className="chart-viewtabs"
          />
          <Row align="center" gap={2} className="chart-actions">
            <SavedViews
              getCurrent={() => ({ tab: shown.view, state: api.current!.getState() })}
              apply={(view) => show(view.tab, view.state)}
            />
            <div ref={setSettingsSlot} className="chart-settings-slot" />
          </Row>
        </Row>
      </Box>
      <Column grow>
        <Chart
          // A new world is a new chart: its state doesn't carry across campaigns.
          key={`${campaign ?? ""}:${shown.key}`}
          ref={api}
          data={viewData}
          initialState={shown.initialState}
          settingsSlot={settingsSlot}
        />
      </Column>
    </Column>
  );
}
