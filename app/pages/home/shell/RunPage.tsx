// The Table view (/<campaign>/run): the session runner over the next planned
// session (virtual:session-data, backed by scripts/session-cards.py). Runner
// shows its own empty page when there is no session folder with a flow chart.
// Loaded lazily, so the timeline doesn't pay for the runner.

import data from "virtual:session-data";
import { Runner } from "../session/Runner.js";

export function Component() {
  return (
    <>
      <title>Session Runner</title>
      <Runner data={data} />
    </>
  );
}
