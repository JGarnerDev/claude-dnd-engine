// What Play mode keeps track of at the table, and the rules that change it (pure: every
// function returns a new state). Dice come from a Roller passed in, so tests can fix them.

import { COINS, type Coin, type Coins, type Item, type PlayBlock } from "./play-block.js";
import type { PlayRow } from "./play-rows.js";

/** Rolls one die with that many sides: 1 to `die`. */
export type Roller = (die: number) => number;
export type D20Mode = "disadvantage" | "normal" | "advantage";

export interface Concentration {
  name: string;
  /** The slot level it was cast with. */
  slot: number;
}

export interface PlayState {
  hp: number;
  temp: number;
  /** Added to the block's HP max for now (Aid, a curse); 0 most of the time. */
  maxHpChange: number;
  /** Slots left, by level: index 0 is 1st level. */
  slots: number[];
  /** Uses left, by pool id. */
  pools: Record<string, number>;
  /** Hit dice left, in the block's order. */
  hitDice: number[];
  concentration: Concentration | null;
  used: { action: boolean; bonus: boolean; reaction: boolean; slot: boolean };
  /** The melee hit a smite can follow this turn. */
  meleeHit: "hit" | "crit" | null;
  /** Reminder lines still running. */
  effects: string[];
  deathSaves: { successes: number; failures: number };
  items: Item[];
  coins: Coins;
}

const FRESH_TURN = {
  used: { action: false, bonus: false, reaction: false, slot: false },
  meleeHit: null,
} as const;
const NO_DEATH_SAVES = { successes: 0, failures: 0 };

export function clamp(n: number, { min, max }: { min: number; max: number }): number {
  return Math.min(max, Math.max(min, n));
}

export function freshState(block: PlayBlock): PlayState {
  return {
    hp: block.hp,
    temp: 0,
    maxHpChange: 0,
    slots: [...block.slots],
    pools: Object.fromEntries(block.pools.map((p) => [p.id, p.max])),
    hitDice: block.hitDice.map((h) => h.count),
    concentration: null,
    ...FRESH_TURN,
    effects: [],
    deathSaves: NO_DEATH_SAVES,
    items: block.items,
    coins: block.coins,
  };
}

export function maxHp(block: PlayBlock, s: Pick<PlayState, "maxHpChange">): number {
  return Math.max(1, block.hp + s.maxHpChange);
}

/** Set HP by hand, inside 0 and the max. Above 0 clears the death saves; 0 ends concentration. */
export function setHp(block: PlayBlock, s: PlayState, hp: number): PlayState {
  const next = clamp(hp, { min: 0, max: maxHp(block, s) });
  return {
    ...s,
    hp: next,
    deathSaves: next > 0 ? NO_DEATH_SAVES : s.deathSaves,
    concentration: next > 0 ? s.concentration : null,
  };
}

export function setMaxHpChange(block: PlayBlock, s: PlayState, change: number): PlayState {
  const next = { ...s, maxHpChange: clamp(change, { min: 1 - block.hp, max: 500 }) };
  return { ...next, hp: Math.min(next.hp, maxHp(block, next)) };
}

export interface DamageTaken {
  state: PlayState;
  /** The DC of the CON save to keep concentrating, or null when there is none to make. */
  saveDc: number | null;
}

/** Take damage: temporary HP goes first. Damage at 0 HP is a failed death save. */
export function takeDamage(s: PlayState, amount: number): DamageTaken {
  if (amount <= 0) return { state: s, saveDc: null };
  const absorbed = Math.min(s.temp, amount);
  const hp = Math.max(0, s.hp - (amount - absorbed));
  const failures = s.hp === 0 ? Math.min(3, s.deathSaves.failures + 1) : s.deathSaves.failures;
  const concentration = hp > 0 ? s.concentration : null;
  return {
    state: {
      ...s,
      temp: s.temp - absorbed,
      hp,
      concentration,
      deathSaves: { ...s.deathSaves, failures },
    },
    saveDc: concentration ? clamp(Math.floor(amount / 2), { min: 10, max: 30 }) : null,
  };
}

export function heal(block: PlayBlock, s: PlayState, amount: number): PlayState {
  return amount <= 0 ? s : setHp(block, s, s.hp + amount);
}

/** Temporary HP doesn't add up: keep the higher. */
export function gainTemp(s: PlayState, amount: number): PlayState {
  return { ...s, temp: Math.max(s.temp, amount) };
}

export function newTurn(s: PlayState): PlayState {
  return { ...s, ...FRESH_TURN };
}

/** Whether a slot pays for it, or a pool does ("free"). */
export type Payment = number | "free";

/** The ways to pay for a spell now, cheapest first: a free cast, then each slot level left. */
export function payments(row: PlayRow, s: PlayState): Payment[] {
  if (row.slot === null) return [];
  const lowest = row.slot;
  const free = row.spec?.freePool;
  const slots = s.used.slot
    ? []
    : s.slots.flatMap((left, i) => (left > 0 && i + 1 >= lowest ? [i + 1] : []));
  return free && (s.pools[free] ?? 0) > 0 ? ["free", ...slots] : slots;
}

/** Why the play can't be used now, in a few words for its button; null when it can. */
export function blocked(row: PlayRow, s: PlayState): string | null {
  const { spec } = row;
  if (s.hp === 0) return "At 0 HP";
  if (row.part === "action" && s.used.action) return "Action used";
  if (row.part === "bonus" && s.used.bonus) return "Bonus used";
  if (row.part === "reaction" && s.used.reaction) return "Reaction used";
  if (spec?.afterMeleeHit && !s.meleeHit) return "Hit first";
  if (spec?.repeats && s.concentration?.name !== row.item.lead) return "Cast it first";
  if (spec?.pool && (s.pools[spec.pool] ?? 0) === 0) return "None left";
  if (row.slot !== null && payments(row, s).length === 0)
    return s.used.slot ? "Slot used" : "No slots";
  return null;
}

/** The spell that casting this would end, or null. */
export function wouldEnd(row: PlayRow, s: PlayState): string | null {
  return row.concentration && s.concentration ? s.concentration.name : null;
}

export interface UseOptions {
  /** How to pay for a spell; the cheapest way when left out. */
  payment?: Payment;
  /** HP to spend from an `amount` pool. */
  amount?: number;
}

export interface Used {
  state: PlayState;
  /** The slot level it was cast at (a free cast and a repeat included), or null. */
  castAt: number | null;
}

/** Use a play: spend what it costs and start what it starts. Throws when it is blocked. */
export function usePlay(row: PlayRow, s: PlayState, opts: UseOptions = {}): Used {
  const reason = blocked(row, s);
  if (reason) throw new Error(`${row.name}: ${reason}`);
  const { spec } = row;
  const pools = { ...s.pools };
  const slots = [...s.slots];
  const used = { ...s.used };
  let castAt = spec?.repeats ? (s.concentration?.slot ?? null) : null;

  if (row.slot !== null) {
    const ways = payments(row, s);
    const pay = opts.payment ?? ways[0];
    if (!ways.includes(pay)) throw new Error(`${row.name}: can't be paid for with ${pay}`);
    if (pay === "free") {
      if (spec?.freePool) pools[spec.freePool] -= 1;
      castAt = row.slot;
    } else {
      slots[pay - 1] -= 1;
      used.slot = true;
      castAt = pay;
    }
  }
  if (spec?.pool) {
    const spend = spec.amount ? (opts.amount ?? 1) : 1;
    if (!Number.isInteger(spend) || spend < 1 || spend > pools[spec.pool])
      throw new Error(`${row.name}: can't spend ${spend}`);
    pools[spec.pool] -= spend;
  }
  if (row.part !== "free") used[row.part] = true;
  const effect = spec?.effect;
  return {
    castAt,
    state: {
      ...s,
      pools,
      slots,
      used,
      // One hit sets up one smite.
      meleeHit: spec?.afterMeleeHit ? null : s.meleeHit,
      concentration: row.concentration
        ? { name: row.item.lead ?? row.name, slot: castAt ?? 0 }
        : s.concentration,
      effects: effect ? [...s.effects.filter((e) => e !== effect), effect] : s.effects,
    },
  };
}

/** Record how an attack went. Only a melee hit on your own turn (the action) sets up a smite. */
export function attackLanded(row: PlayRow, s: PlayState, crit: boolean): PlayState {
  if (!row.spec?.attack?.melee || row.part !== "action") return s;
  return { ...s, meleeHit: crit ? "crit" : "hit" };
}

export function shortRest(
  block: PlayBlock,
  s: PlayState,
  { diceSpent, healed }: { diceSpent: readonly number[]; healed: number },
): PlayState {
  const back = block.pools.filter((p) => p.rest === "short").map((p) => [p.id, p.max]);
  return heal(
    block,
    {
      ...s,
      ...FRESH_TURN,
      effects: [],
      pools: { ...s.pools, ...Object.fromEntries(back) },
      hitDice: s.hitDice.map((left, i) => Math.max(0, left - (diceSpent[i] ?? 0))),
    },
    healed,
  );
}

/** Everything back. Items, coins and nothing else carry over. */
export function longRest(block: PlayBlock, s: PlayState): PlayState {
  return { ...freshState(block), items: s.items, coins: s.coins };
}

// ---- Dice ----

export interface DiceRoll {
  dice: number[];
  mod: number;
  total: number;
}

export function rollDice(
  roll: Roller,
  { count, die, mod }: { count: number; die: number; mod: number },
): DiceRoll {
  const dice = Array.from({ length: count }, () => roll(die));
  return { dice, mod, total: Math.max(0, dice.reduce((a, b) => a + b, 0) + mod) };
}

export interface D20Roll {
  dice: number[];
  mode: D20Mode;
  /** The die that counts. */
  natural: number;
  bonus: number;
  total: number;
}

function scoreD20(dice: number[], mode: D20Mode, bonus: number): D20Roll {
  const natural = mode === "disadvantage" ? Math.min(...dice) : Math.max(...dice);
  return { dice, mode, natural, bonus, total: natural + bonus };
}

export function rollD20(roll: Roller, { bonus, mode }: { bonus: number; mode: D20Mode }): D20Roll {
  const dice = mode === "normal" ? [roll(20)] : [roll(20), roll(20)];
  return scoreD20(dice, mode, bonus);
}

/** Advantage added after the roll (Lucky): a second d20, or disadvantage cancelled. */
export function addAdvantage(roll: Roller, r: D20Roll): D20Roll {
  if (r.mode === "advantage") return r;
  if (r.mode === "disadvantage") return scoreD20([r.dice[0]], "normal", r.bonus);
  return scoreD20([r.dice[0], roll(20)], "advantage", r.bonus);
}

/** The dice a play rolls: more for a higher slot and an extra that applies, twice on a crit. */
export function playDice(
  row: PlayRow,
  { castAt, extra, crit }: { castAt: number | null; extra: boolean; crit: boolean },
): { count: number; die: number; mod: number } | null {
  const r = row.spec?.roll;
  if (!r) return null;
  const base = Number.parseInt(row.item.level ?? "", 10);
  const above = castAt === null || Number.isNaN(base) ? 0 : Math.max(0, castAt - base);
  const count = r.count + above * r.perSlot + (extra ? (row.spec?.extra?.count ?? 0) : 0);
  return { count: crit ? count * 2 : count, die: r.die, mod: r.mod };
}

export function abilityMod(score: number): number {
  return Math.floor((score - 10) / 2);
}

// ---- Saving ----

const VERSION = 1;

const num = (v: unknown, fallback: number, range: { min: number; max: number }): number =>
  typeof v === "number" && Number.isInteger(v) ? clamp(v, range) : fallback;
const rec = (v: unknown): Record<string, unknown> =>
  typeof v === "object" && v !== null && !Array.isArray(v) ? (v as Record<string, unknown>) : {};

function savedItems(v: unknown, fallback: Item[]): Item[] {
  if (!Array.isArray(v)) return fallback;
  return v.flatMap((x) => {
    const { name, count, note } = rec(x);
    return typeof name === "string" && name !== ""
      ? [
          {
            name,
            count: num(count, 1, { min: 0, max: 99999 }),
            note: typeof note === "string" ? note : "",
          },
        ]
      : [];
  });
}

export function saveText(s: PlayState): string {
  return JSON.stringify({ version: VERSION, state: s });
}

/**
 * The saved state, checked against the block as it is now: a pool or slot level the guide
 * has since gained starts full, one it lost is dropped, and nothing passes its max.
 */
export function loadText(block: PlayBlock, saved: string | null): PlayState {
  const fresh = freshState(block);
  let raw: Record<string, unknown>;
  try {
    raw = rec(JSON.parse(saved ?? "null"));
  } catch {
    return fresh;
  }
  if (raw.version !== VERSION) return fresh;
  const s = rec(raw.state);
  const slots = Array.isArray(s.slots) ? s.slots : [];
  const hitDice = Array.isArray(s.hitDice) ? s.hitDice : [];
  const pools = rec(s.pools);
  const used = rec(s.used);
  const conc = rec(s.concentration);
  const saves = rec(s.deathSaves);
  const coins = rec(s.coins);
  const maxHpChange = num(s.maxHpChange, 0, { min: 1 - block.hp, max: 500 });
  const three = { min: 0, max: 3 };
  return {
    hp: num(s.hp, block.hp, { min: 0, max: maxHp(block, { maxHpChange }) }),
    temp: num(s.temp, 0, { min: 0, max: 999 }),
    maxHpChange,
    slots: block.slots.map((max, i) => num(slots[i], max, { min: 0, max })),
    pools: Object.fromEntries(
      block.pools.map((p) => [p.id, num(pools[p.id], p.max, { min: 0, max: p.max })]),
    ),
    hitDice: block.hitDice.map((h, i) => num(hitDice[i], h.count, { min: 0, max: h.count })),
    concentration:
      typeof conc.name === "string"
        ? { name: conc.name, slot: num(conc.slot, 1, { min: 0, max: 9 }) }
        : null,
    used: {
      action: used.action === true,
      bonus: used.bonus === true,
      reaction: used.reaction === true,
      slot: used.slot === true,
    },
    meleeHit: s.meleeHit === "hit" || s.meleeHit === "crit" ? s.meleeHit : null,
    effects: Array.isArray(s.effects)
      ? s.effects.filter((e): e is string => typeof e === "string")
      : [],
    deathSaves: {
      successes: num(saves.successes, 0, three),
      failures: num(saves.failures, 0, three),
    },
    items: savedItems(s.items, fresh.items),
    coins: Object.fromEntries(
      COINS.map((c) => [c, num(coins[c], fresh.coins[c], { min: 0, max: 9_999_999 })]),
    ) as Record<Coin, number>,
  };
}
