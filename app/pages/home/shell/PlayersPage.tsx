// The Players view (/players): every player's guide to their own PC, over
// meta/player-guides/*.md (virtual:player-guides). Player-safe, so it carries
// no DM chrome and sits outside any campaign.

import files from "virtual:player-guides";
import { PlayerGuide } from "../player/PlayerGuide.js";

export function Component() {
  return (
    <>
      <title>Player Guide</title>
      <PlayerGuide files={files} />
    </>
  );
}
