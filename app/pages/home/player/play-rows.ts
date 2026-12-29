// Play mode's rows (pure): every play in the guide's Turn section, with the play block's
// dice and counts joined on by lead. A play the block doesn't mention still gets a row: a
// spell spends a slot of its level, anything else only uses up its part of the turn.

import type { GuideItem, TreeSection } from "./guide-items.js";
import type { PlayBlock, PlayPart, PlaySpec } from "./play-block.js";

export interface PlayRow {
  /** Stable key, unique across the board. */
  id: string;
  name: string;
  part: PlayPart;
  /** The guide's own text: detail, bullets, upcast, tip. */
  item: GuideItem;
  spec: PlaySpec | null;
  /** The lowest slot it can be cast with, or null when it needs none. */
  slot: number | null;
  concentration: boolean;
}

export interface Board {
  rows: PlayRow[];
  /** Turn lines with no play of their own (movement advice), as inline markdown. */
  tips: string[];
  problem: string | null;
}

function partOf(groupTitle: string): PlayPart {
  const t = groupTitle.toLowerCase();
  if (t.startsWith("action")) return "action";
  if (t.startsWith("bonus")) return "bonus";
  if (t.startsWith("reaction")) return "reaction";
  return "free";
}

function slotOf(item: GuideItem): number | null {
  const level = item.level === null ? NaN : Number.parseInt(item.level, 10);
  return Number.isNaN(level) ? null : level;
}

function rowsOf(item: GuideItem, lead: string, part: PlayPart, specs: PlaySpec[]): PlayRow[] {
  const base = { item, slot: slotOf(item), concentration: item.concentration };
  if (specs.length === 0) return [{ ...base, id: item.id, name: lead, part, spec: null }];
  return specs.map((spec) => ({
    ...base,
    id: `${spec.part}/${spec.name}`,
    name: spec.name,
    part: spec.part,
    spec,
    slot: spec.repeats ? null : base.slot,
    concentration: base.concentration && !spec.repeats,
  }));
}

export function boardOf(tree: readonly TreeSection[], block: PlayBlock): Board {
  const turn = tree.find((s) => s.title === "Turn");
  if (!turn) return { rows: [], tips: [], problem: "the guide has no Turn section" };
  const items = turn.groups.flatMap((g) =>
    g.items.map((i) => ({ item: i, part: partOf(g.title) })),
  );
  const rows = items.flatMap(({ item, part }) =>
    item.lead === null
      ? []
      : rowsOf(
          item,
          item.lead,
          part,
          block.plays.filter((p) => p.lead === item.lead),
        ),
  );
  const unknown = block.plays.find((p) => !items.some(({ item }) => item.lead === p.lead));
  return {
    rows,
    tips: items.filter(({ item }) => item.lead === null).map(({ item }) => item.detail),
    problem: unknown ? `the play block names "${unknown.lead}", which isn't in Turn` : null,
  };
}
