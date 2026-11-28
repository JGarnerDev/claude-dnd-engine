// The DM pages' top bar: the campaign's name (back to its home), the campaign
// switcher, and the way into the Table and Players views. Later phases add the
// trail and the Ctrl+K search here.

import { Row, Select } from "jeff-ui";
import { useLocation, useNavigate } from "react-router";
import { switchCampaign } from "./campaigns.js";
import { useCampaign } from "./CampaignContext.js";
import { RouteLink } from "./RouteLink.js";

export function TopBar() {
  const { campaigns, current } = useCampaign();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  return (
    <Row justify="between" align="center" gap={3} className="shell-topbar">
      <Row align="center" gap={3}>
        <RouteLink to={`/${current.id}/timeline`} variant="nav" className="shell-crest">
          {current.label}
        </RouteLink>
        {campaigns.length > 1 && (
          <Select
            className="shell-campaign-select"
            label="Campaign"
            options={campaigns.map((c) => ({ value: c.id, label: c.label }))}
            value={current.id}
            onChange={(id) => navigate(switchCampaign(pathname, id))}
          />
        )}
      </Row>
      <Row align="center" gap={2}>
        <RouteLink to={`/${current.id}/run`} variant="button">
          Run session
        </RouteLink>
        <RouteLink to="/players" variant="button">
          Player guide
        </RouteLink>
      </Row>
    </Row>
  );
}
