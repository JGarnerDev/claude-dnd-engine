// One entity's page, /<campaign>/<kind>/<slug>: the runner's entity view (header,
// fields, body fetched from /__entity), with its [[wikilinks]] going to their own
// pages. Phase 4 of tasks/app-navigation/PLAN.md grows this into the full entity
// page (relations, appearances, peek drawer, trail).

import { Column } from "jeff-ui";
import { useLoaderData, useNavigate } from "react-router";
import { EntityView } from "../session/EntityView.js";
import { SessionContext } from "../session/SessionContext.js";
import "../session/session.css";
import { useCampaign } from "./CampaignContext.js";
import "./shell.css";
import { type EntityEntry, type EntityTable, entityPath } from "./entities.js";

export interface EntityPageData {
  table: EntityTable;
  entry: EntityEntry;
}

export function EntityPage() {
  const { table, entry } = useLoaderData() as EntityPageData;
  const { current } = useCampaign();
  const navigate = useNavigate();
  const links = {
    known: (name: string) => table.byName(name) !== undefined,
    openEntity: (name: string) => {
      const to = table.byName(name);
      if (to) navigate(entityPath(current.id, to));
    },
  };
  return (
    <SessionContext value={links}>
      <title>{`${entry.ref.name} · ${current.label}`}</title>
      <Column grow className="shell-entity">
        <EntityView e={entry.ref} root={table.root} />
      </Column>
    </SessionContext>
  );
}
export { EntityPage as Component };
