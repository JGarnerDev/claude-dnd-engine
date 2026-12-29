// The play block: the numbers Play mode needs for one PC, kept as a fenced
// "json play" block in its guide, before the first `## ` heading (pure). It is
// optional: a guide without one has no Play mode. The rules text stays in the guide's
// `## Turn` lists; the block only adds dice, counts and gear to the plays named there.
// The guide is public, so everything in the block is too.

export const PLAY_PARTS = ["action", "bonus", "reaction", "free"] as const;
export type PlayPart = (typeof PLAY_PARTS)[number];

export interface HitDice {
  die: number;
  count: number;
}

/** A power with a set number of uses (or points) that a rest gives back. */
export interface Pool {
  id: string;
  name: string;
  max: number;
  rest: "short" | "long";
  /** True for points that add a d20 to a roll already made (Lucky). */
  reroll: boolean;
}

export interface PlayRoll {
  count: number;
  die: number;
  mod: number;
  kind: "damage" | "heal";
  /** The damage type, or "" for healing. */
  type: string;
  /** Extra dice for each slot level above the spell's own. */
  perSlot: number;
}

export interface PlaySpec {
  /** The bold lead of the play in the guide's Turn section, without its spell tags. */
  lead: string;
  name: string;
  part: PlayPart;
  attack: { bonus: number; melee: boolean } | null;
  roll: PlayRoll | null;
  /** The pool it spends one use of (or an amount the player picks, with `amount`). */
  pool: string | null;
  /** A pool that pays for the cast in place of a slot. */
  freePool: string | null;
  amount: boolean;
  /** Only right after a melee hit on your own turn. */
  afterMeleeHit: boolean;
  /** Repeats a spell while you concentrate on it: no slot, dice from the level it was cast at. */
  repeats: boolean;
  /** Dice the player can add when a condition holds (Divine Smite against undead). */
  extra: { label: string; count: number } | null;
  /** The short line under its name; the guide's own text when null. */
  note: string | null;
  onHit: string | null;
  /** A reminder that stays on the board until it is ended. */
  effect: string | null;
}

export interface Item {
  name: string;
  count: number;
  note: string;
}

export const COINS = ["pp", "gp", "ep", "sp", "cp"] as const;
export type Coin = (typeof COINS)[number];
export type Coins = Record<Coin, number>;

export interface PlayBlock {
  hp: number;
  initiative: number;
  hitDice: HitDice[];
  /** Spell slots by level: index 0 is 1st level. */
  slots: number[];
  pools: Pool[];
  plays: PlaySpec[];
  items: Item[];
  coins: Coins;
}

export type ParsedBlock =
  | { block: PlayBlock; problem: null }
  | { block: null; problem: string }
  | { block: null; problem: null };

const FENCE = /^```json play[ \t]*\r?\n([\s\S]*?)^```[ \t]*\r?$/m;

type Fields = Record<string, unknown>;

/** The value as an object holding only the known keys; throws otherwise. */
function fields(v: unknown, where: string, known: readonly string[]): Fields {
  if (typeof v !== "object" || v === null || Array.isArray(v))
    throw new Error(`${where} must be an object`);
  for (const k of Object.keys(v))
    if (!known.includes(k)) throw new Error(`${where} has an unknown field "${k}"`);
  return v as Fields;
}

function list(v: unknown, where: string): unknown[] {
  if (!Array.isArray(v)) throw new Error(`${where} must be a list`);
  return v;
}

function text(v: unknown, where: string): string {
  if (typeof v !== "string" || v.trim() === "") throw new Error(`${where} must be text`);
  return v;
}

function whole(v: unknown, where: string, min: number): number {
  if (typeof v !== "number" || !Number.isInteger(v) || v < min || v > 99999)
    throw new Error(`${where} must be a whole number, ${min} or more`);
  return v;
}

function flag(v: unknown, where: string): boolean {
  if (v !== undefined && typeof v !== "boolean") throw new Error(`${where} must be true or false`);
  return v === true;
}

function oneOf<T extends string>(v: unknown, where: string, allowed: readonly T[]): T {
  const hit = allowed.find((a) => a === v);
  if (hit === undefined) throw new Error(`${where} must be one of ${allowed.join(", ")}`);
  return hit;
}

const optional = <T>(v: unknown, read: (v: unknown) => T): T | null =>
  v === undefined ? null : read(v);

function die(v: unknown, where: string): number {
  const n = whole(v, where, 4);
  if (![4, 6, 8, 10, 12, 20].includes(n)) throw new Error(`${where} must be 4, 6, 8, 10, 12 or 20`);
  return n;
}

function pool(v: unknown, where: string): Pool {
  const f = fields(v, where, ["id", "name", "max", "rest", "reroll"]);
  return {
    id: text(f.id, `${where}.id`),
    name: text(f.name, `${where}.name`),
    max: whole(f.max, `${where}.max`, 1),
    rest: oneOf(f.rest, `${where}.rest`, ["short", "long"]),
    reroll: flag(f.reroll, `${where}.reroll`),
  };
}

function roll(v: unknown, where: string): PlayRoll {
  const f = fields(v, where, ["count", "die", "mod", "kind", "type", "perSlot"]);
  return {
    count: whole(f.count, `${where}.count`, 1),
    die: die(f.die, `${where}.die`),
    mod: whole(f.mod, `${where}.mod`, -10),
    kind: oneOf(f.kind, `${where}.kind`, ["damage", "heal"]),
    type: f.type === undefined ? "" : text(f.type, `${where}.type`),
    perSlot: f.perSlot === undefined ? 0 : whole(f.perSlot, `${where}.perSlot`, 0),
  };
}

const PLAY_FIELDS = [
  "lead",
  "name",
  "part",
  "attack",
  "roll",
  "pool",
  "freePool",
  "amount",
  "afterMeleeHit",
  "repeats",
  "extra",
  "note",
  "onHit",
  "effect",
];

function play(v: unknown, where: string): PlaySpec {
  const f = fields(v, where, PLAY_FIELDS);
  const lead = text(f.lead, `${where}.lead`);
  const spec: PlaySpec = {
    lead,
    name: f.name === undefined ? lead : text(f.name, `${where}.name`),
    part: oneOf(f.part, `${where}.part`, PLAY_PARTS),
    attack: optional(f.attack, (a) => {
      const g = fields(a, `${where}.attack`, ["bonus", "melee"]);
      return {
        bonus: whole(g.bonus, `${where}.attack.bonus`, -10),
        melee: flag(g.melee, `${where}.attack.melee`),
      };
    }),
    roll: optional(f.roll, (r) => roll(r, `${where}.roll`)),
    pool: optional(f.pool, (p) => text(p, `${where}.pool`)),
    freePool: optional(f.freePool, (p) => text(p, `${where}.freePool`)),
    amount: flag(f.amount, `${where}.amount`),
    afterMeleeHit: flag(f.afterMeleeHit, `${where}.afterMeleeHit`),
    repeats: flag(f.repeats, `${where}.repeats`),
    extra: optional(f.extra, (e) => {
      const g = fields(e, `${where}.extra`, ["label", "count"]);
      return {
        label: text(g.label, `${where}.extra.label`),
        count: whole(g.count, `${where}.extra.count`, 1),
      };
    }),
    note: optional(f.note, (n) => text(n, `${where}.note`)),
    onHit: optional(f.onHit, (n) => text(n, `${where}.onHit`)),
    effect: optional(f.effect, (n) => text(n, `${where}.effect`)),
  };
  if (spec.attack && spec.roll?.kind !== "damage")
    throw new Error(`${where} has an attack, so it needs a damage roll`);
  if (spec.amount && !spec.pool) throw new Error(`${where} has an amount, so it needs a pool`);
  return spec;
}

function item(v: unknown, where: string): Item {
  const f = fields(v, where, ["name", "count", "note"]);
  return {
    name: text(f.name, `${where}.name`),
    count: whole(f.count, `${where}.count`, 0),
    note: f.note === undefined ? "" : text(f.note, `${where}.note`),
  };
}

function coins(v: unknown): Coins {
  const f = fields(v, "coins", COINS);
  const of = (c: Coin) => (f[c] === undefined ? 0 : whole(f[c], `coins.${c}`, 0));
  return { pp: of("pp"), gp: of("gp"), ep: of("ep"), sp: of("sp"), cp: of("cp") };
}

function noRepeats(names: readonly string[], where: string): void {
  const twice = names.find((n, i) => names.indexOf(n) !== i);
  if (twice !== undefined) throw new Error(`${where} has "${twice}" twice`);
}

function readBlock(json: string): PlayBlock {
  const f = fields(JSON.parse(json), "the block", [
    "hp",
    "initiative",
    "hitDice",
    "slots",
    "pools",
    "plays",
    "items",
    "coins",
  ]);
  const block: PlayBlock = {
    hp: whole(f.hp, "hp", 1),
    initiative: whole(f.initiative, "initiative", -10),
    hitDice: list(f.hitDice, "hitDice").map((h, i) => {
      const g = fields(h, `hitDice[${i}]`, ["die", "count"]);
      return {
        die: die(g.die, `hitDice[${i}].die`),
        count: whole(g.count, `hitDice[${i}].count`, 1),
      };
    }),
    slots: list(f.slots, "slots").map((s, i) => whole(s, `slots[${i}]`, 0)),
    pools: list(f.pools, "pools").map((p, i) => pool(p, `pools[${i}]`)),
    plays: list(f.plays, "plays").map((p, i) => play(p, `plays[${i}]`)),
    items: list(f.items, "items").map((x, i) => item(x, `items[${i}]`)),
    coins: coins(f.coins),
  };
  if (block.slots.length > 9) throw new Error("slots has more than nine levels");
  noRepeats(
    block.pools.map((p) => p.id),
    "pools",
  );
  noRepeats(
    block.plays.map((p) => `${p.part}: ${p.name}`),
    "plays",
  );
  noRepeats(
    block.items.map((x) => x.name.toLowerCase()),
    "items",
  );
  const ids = block.pools.map((p) => p.id);
  for (const p of block.plays)
    for (const id of [p.pool, p.freePool])
      if (id !== null && !ids.includes(id))
        throw new Error(`plays: "${p.name}" uses a pool "${id}" that isn't in pools`);
  return block;
}

/**
 * The guide's play block, checked whole. Both null when the guide has none; a problem to
 * show when it has one that can't be used.
 */
export function parsePlayBlock(guideText: string): ParsedBlock {
  const beforeSections = guideText.split(/^## /m)[0];
  if (!/^```json play/m.test(beforeSections)) return { block: null, problem: null };
  const json = FENCE.exec(beforeSections)?.[1];
  if (json === undefined) return { block: null, problem: "the play block has no closing fence" };
  try {
    return { block: readBlock(json), problem: null };
  } catch (e) {
    return { block: null, problem: e instanceof Error ? e.message : String(e) };
  }
}
