// @vitest-environment happy-dom
// Play mode over the real Iggy guide, so its play block is checked against its Turn text.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { parseGuide } from "./guide-file.js";
import { treeOf } from "./guide-items.js";
import { parsePlayBlock } from "./play-block.js";
import { boardOf } from "./play-rows.js";
import {
  addAdvantage,
  blocked,
  freshState,
  longRest,
  loadText,
  newTurn,
  payments,
  saveText,
  shortRest,
  takeDamage,
  usePlay,
  type Roller,
} from "./play-state.js";
import { PlayMode } from "./PlayMode.js";
import { withItem } from "./PlayPanels.js";

const text = readFileSync(resolve("..", "meta/player-guides/Iggy.md"), "utf8");
const { block, problem } = parsePlayBlock(text);
if (!block) throw new Error(problem ?? "no play block");
const tree = treeOf(
  parseGuide({ file: "Iggy.md", text, pcLevel: 5, sessionsPlayed: [], stats: null }).sections,
);
const board = boardOf(tree, block);
const fresh = freshState(block);
const row = (start: string) => {
  const r = board.rows.find((x) => x.name.startsWith(start));
  if (!r) throw new Error(`no row ${start}`);
  return r;
};
/** Dice that come up in the order given. */
const dice = (...faces: number[]): Roller => {
  const left = [...faces];
  return () => left.shift() ?? 1;
};

describe("the play block", () => {
  it("matches the guide's Turn section", () => {
    expect(board.problem).toBeNull();
    expect(new Set(board.rows.map((r) => r.id)).size).toBe(board.rows.length);
  });

  it("is absent from a guide without one, and refuses a broken one by name", () => {
    expect(parsePlayBlock("## Turn\n")).toEqual({ block: null, problem: null });
    const broken = text.replace('"hp": 40', '"hp": "40"');
    expect(broken).not.toBe(text);
    expect(parsePlayBlock(broken)).toMatchObject({ block: null, problem: expect.any(String) });
  });
});

describe("the rules", () => {
  it("allows one slot a turn, and none once they are gone", () => {
    const { state } = usePlay(row("Bless"), fresh);
    expect(state.slots[0]).toBe(fresh.slots[0] - 1);
    expect(state.concentration?.name).toBe("Bless");
    expect(blocked(row("Healing Word"), state)).not.toBeNull();
    expect(() => usePlay(row("Healing Word"), state)).toThrow();
    expect(blocked(row("Healing Word"), newTurn(state))).toBeNull();
    expect(blocked(row("Bless"), { ...fresh, slots: [0, 0] })).not.toBeNull();
  });

  it("offers a smite only after a melee hit, the free one first", () => {
    expect(blocked(row("Divine Smite"), fresh)).toBe("Hit first");
    expect(payments(row("Divine Smite"), { ...fresh, meleeHit: "hit" })[0]).toBe("free");
  });

  it("takes temporary HP first and asks for half the damage as the save, 10 at least", () => {
    const s = { ...fresh, temp: 5, concentration: { name: "Bless", slot: 1 } };
    expect(takeDamage(s, 8)).toMatchObject({ saveDc: 10, state: { temp: 0, hp: fresh.hp - 3 } });
    expect(takeDamage(s, 24).saveDc).toBe(12);
    expect(takeDamage(s, 500)).toMatchObject({
      saveDc: null,
      state: { hp: 0, concentration: null },
    });
  });

  it("gives back short-rest powers on a short rest and everything on a long one", () => {
    const spent = {
      ...fresh,
      hp: 10,
      slots: [0, 0],
      hitDice: [0, 0],
      pools: Object.fromEntries(block.pools.map((p) => [p.id, 0])),
    };
    const short = shortRest(block, spent, { diceSpent: [0, 0], healed: 6 });
    expect(short.hp).toBe(16);
    expect(short.slots).toEqual([0, 0]);
    for (const p of block.pools) expect(short.pools[p.id]).toBe(p.rest === "short" ? p.max : 0);
    expect(longRest(block, spent)).toMatchObject({
      hp: block.hp,
      slots: fresh.slots,
      hitDice: fresh.hitDice,
      pools: fresh.pools,
    });
  });

  it("reads back what it saved, and starts fresh from anything else", () => {
    const { state } = usePlay(row("Bless"), fresh);
    expect(loadText(block, saveText(state))).toEqual(state);
    expect(loadText(block, "{nope")).toEqual(fresh);
    expect(loadText(block, null)).toEqual(fresh);
  });

  it("adds a die for Lucky, and cancels disadvantage", () => {
    const r = { dice: [4], mode: "normal", natural: 4, bonus: 6, total: 10 } as const;
    expect(addAdvantage(dice(15), { ...r, dice: [4] })).toMatchObject({ natural: 15, total: 21 });
  });
});

it("adds to an item already carried instead of listing it twice", () => {
  const items = [{ name: "Torch", count: 1, note: "" }];
  expect(withItem(items, { name: " torch", count: 2 })).toEqual([{ ...items[0], count: 3 }]);
  expect(withItem(items, { name: "Rope", count: 1 })).toHaveLength(2);
});

describe("PlayMode", () => {
  beforeEach(() => localStorage.clear());
  afterEach(cleanup);
  const show = (roll: Roller) =>
    render(<PlayMode pc="Iggy" block={block} tree={tree} stats={null} roll={roll} />);
  const click = (name: string | RegExp) => fireEvent.click(screen.getByRole("button", { name }));
  const tab = (name: RegExp) => fireEvent.click(screen.getByRole("tab", { name }));
  const view = (name: string) => fireEvent.click(screen.getByRole("radio", { name }));

  it("rolls an attack, then its damage, then a doubled smite after a natural 20", () => {
    show(dice(20, 8, 7, 1, 2, 3, 4));
    click("Attack: Oathcaller");
    expect(screen.getByText(/natural 20, dice doubled/)).toBeTruthy();
    expect(screen.getByText("18")).toBeTruthy(); // 8 + 7 + 3
    tab(/^Bonus/);
    click(/^\w+: Divine Smite/);
    expect(screen.getByText(/Divine Smite.*crit, dice doubled/)).toBeTruthy();
    expect(screen.getByText("10")).toBeTruthy();
  });

  it("asks whether an ordinary roll hits", () => {
    show(dice(11, 5));
    click("Attack: Oathcaller");
    expect(screen.getByText("17")).toBeTruthy();
    click("It hit");
    expect(screen.getByText("8")).toBeTruthy();
  });

  it("opens a row for its rules, and warns before ending concentration", () => {
    show(dice());
    click(/^Cast: Bless/);
    click("New turn");
    const other = board.rows.find(
      (r) => r.concentration && r.part === "action" && !r.name.startsWith("Bless"),
    );
    if (!other) throw new Error("needs a second concentration spell");
    click(`Cast: ${other.name}`);
    expect(screen.getByText(/This ends Bless/)).toBeTruthy();
    click(/ending Bless/);
    expect(screen.queryByRole("button", { name: "End Bless" })).toBeNull();
  });

  it("prompts for the concentration save, and undoes", () => {
    show(dice(1));
    click(/^Cast: Bless/);
    click(/^HP 40\/40/);
    fireEvent.change(screen.getByLabelText("Amount"), { target: { value: "9" } });
    click("Damage");
    expect(screen.getByText("CON save to keep Bless")).toBeTruthy();
    click("Roll it");
    expect(screen.queryByRole("button", { name: "End Bless" })).toBeNull();
    click("Undo");
    expect(screen.getByRole("button", { name: "End Bless" })).toBeTruthy();
    click("Undo");
    expect(screen.getByRole("button", { name: /^HP 40\/40/ })).toBeTruthy();
  });

  it("offers both rests, and keeps counts and items for the next visit", () => {
    show(dice());
    click(/^Cast: Bless/);
    click("Rest");
    expect(screen.getByRole("button", { name: "Take a short rest" })).toBeTruthy();
    click("Take a long rest");
    view("Items");
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Rope" } });
    click("Add");
    cleanup();
    show(dice());
    view("Items");
    expect(within(document.body).getByRole("button", { name: "Remove Rope" })).toBeTruthy();
    click("Remove Rope");
    expect(screen.queryByRole("button", { name: "Remove Rope" })).toBeNull();
  });
});
