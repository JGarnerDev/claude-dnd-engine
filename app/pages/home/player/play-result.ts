// The last roll or use, as the bar at the bottom of Play mode shows it (types and wording).

import type { PlayRow } from "./play-rows.js";
import type { D20Roll, DiceRoll } from "./play-state.js";

export type Result =
  | {
      kind: "attack";
      row: PlayRow;
      d20: D20Roll;
      /** Null until the player says whether it hit. */
      outcome: "hit" | "crit" | "miss" | null;
      damage: DiceRoll | null;
    }
  | { kind: "check"; name: string; d20: D20Roll }
  | { kind: "concentration"; spell: string; dc: number }
  | { kind: "dice"; row: PlayRow; roll: DiceRoll; castAt: number | null; crit: boolean }
  | { kind: "heal"; name: string; total: number }
  | { kind: "note"; text: string };

export function signed(n: number): string {
  return n < 0 ? `−${-n}` : `+${n}`;
}

/** "11 + 6", or "11, 4 (advantage) + 6". */
export function d20Text(r: D20Roll): string {
  const dice = r.mode === "normal" ? `${r.natural}` : `${r.dice.join(", ")} (${r.mode})`;
  return `d20: ${dice} ${signed(r.bonus)}`;
}

/** "4 + 2 + 3". */
export function diceText(r: DiceRoll): string {
  const dice = r.dice.join(" + ");
  return r.mod === 0 ? dice : `${dice} ${r.mod < 0 ? "−" : "+"} ${Math.abs(r.mod)}`;
}

const ORDINALS = ["1st", "2nd", "3rd", "4th", "5th", "6th", "7th", "8th", "9th"];

export function ordinal(level: number): string {
  return ORDINALS[level - 1] ?? `${level}`;
}
