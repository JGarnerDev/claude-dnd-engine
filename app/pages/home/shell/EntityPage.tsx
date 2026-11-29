// One entity's page, /<campaign>/<kind>/<slug>: the runner's entity view (header,
// fields, body fetched from /__entity). A plain click on one of its [[wikilinks]]
// peeks at that entity in a drawer over the page (links in the peek peek too), and
// the peek's Open page goes there; a Ctrl or middle click opens the page in a new
// tab. Escape or Close shuts the peek. The page puts itself on the trail.

import { useLayoutEffect, useRef, useState } from "react";
import { Box, Drawer, Icon, IconButton, Row } from "jeff-ui";
import { useLoaderData } from "react-router";
import { EntityView } from "../session/EntityView.js";
import { SessionContext, type SessionCtx } from "../session/SessionContext.js";
import "../session/session.css";
import { useCampaign } from "./CampaignContext.js";
import { type EntityEntry, type EntityTable, entityPath } from "./entities.js";
import { RouteLink } from "./RouteLink.js";
import { useTrailStep } from "./Trail.js";

export interface EntityPageData {
  table: EntityTable;
  entry: EntityEntry;
}

// A peek belongs to the page it was opened on, so going to another page shuts it.
interface Peek {
  on: string;
  entry: EntityEntry;
}

export function EntityPage() {
  const { table, entry } = useLoaderData() as EntityPageData;
  const { current } = useCampaign();
  useTrailStep(entry.ref.name);
  const here = entityPath(current.id, entry);
  const [peek, setPeek] = useState<Peek | null>(null);
  const shown = peek?.on === here ? peek.entry : undefined;
  const panel = useRef<HTMLElement>(null);
  // Braces matter: Chrome's scrollTo returns a Promise, which React would take as cleanup.
  useLayoutEffect(() => {
    panel.current?.scrollTo?.({ top: 0 });
  }, [shown?.ref.path]);
  const links: SessionCtx = {
    known: (name) => table.byName(name) !== undefined,
    hrefFor: (name) => {
      const to = table.byName(name);
      return to && entityPath(current.id, to);
    },
    openEntity: (name) => {
      const to = table.byName(name);
      if (to) setPeek({ on: here, entry: to });
    },
  };
  const close = () => setPeek(null);
  return (
    <SessionContext value={links}>
      <title>{`${entry.ref.name} · ${current.label}`}</title>
      <Drawer
        label="Peek"
        open={shown !== undefined}
        onClose={close}
        panelRef={panel}
        header={
          shown && (
            <Row grow justify="between" align="center" gap={2}>
              <RouteLink to={entityPath(current.id, shown)} variant="button">
                Open page
              </RouteLink>
              <IconButton label="Close the peek" onClick={close}>
                <Icon name="close" />
              </IconButton>
            </Row>
          )
        }
        panel={shown && <EntityView e={shown.ref} root={table.root} />}
      >
        <Box padding={4}>
          <EntityView e={entry.ref} root={table.root} />
        </Box>
      </Drawer>
    </SessionContext>
  );
}
export { EntityPage as Component };
