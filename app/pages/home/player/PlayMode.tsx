// Play mode: a guide's Turn section as a board to run a turn from. HP, slots and
// concentration on top; the plays by part of the turn; the last roll and New turn at the
// bottom. Numbers come from the guide's play block (play-block.ts), the PC's stats, and
// the state kept on this phone (play-store.ts). Rules live in play-state.ts.

import { useState } from "react";
import { Badge, Button, Column, Notice, Pips, ProgressBar, Row, Tabs } from "jeff-ui";
import { InlineMd } from "../session/MarkdownView.js";
import type { PcStats } from "./guide-file.js";
import type { TreeSection } from "./guide-items.js";
import type { PlayBlock, PlayPart } from "./play-block.js";
import { boardOf, type PlayRow } from "./play-rows.js";
import { PlayRows, type Choices } from "./PlayRows.js";
import { HpSheet, RestSheet, type HpChange } from "./PlaySheets.js";
import { ChecksPanel, CountsPanel, ItemsPanel } from "./PlayPanels.js";
import { ResultView } from "./PlayResult.js";
import { ordinal, type Result } from "./play-result.js";
import { usePlayStore } from "./play-store.js";
import {
  abilityMod,
  addAdvantage,
  attackLanded,
  gainTemp,
  heal,
  longRest,
  maxHp,
  newTurn,
  playDice,
  rollD20,
  rollDice,
  setHp,
  shortRest,
  takeDamage,
  usePlay,
  type D20Mode,
  type D20Roll,
  type PlayState,
  type Roller,
} from "./play-state.js";
import "./play.css";

const PARTS: { value: PlayPart; label: string }[] = [
  { value: "action", label: "Action" },
  { value: "bonus", label: "Bonus" },
  { value: "reaction", label: "Reaction" },
  { value: "free", label: "Free" },
];
type View = "turn" | "counts" | "checks" | "items";

export const randomRoller: Roller = (die) => {
  // Reject the uneven tail, so every face is equally likely.
  const limit = Math.floor(2 ** 32 / die) * die;
  const box = new Uint32Array(1);
  do crypto.getRandomValues(box);
  while (box[0] >= limit);
  return (box[0] % die) + 1;
};

export interface PlayModeProps {
  pc: string;
  block: PlayBlock;
  tree: readonly TreeSection[];
  stats: PcStats | null;
  /** The dice; tests pass their own. */
  roll?: Roller;
}

export function PlayMode({ pc, block, tree, stats, roll = randomRoller }: PlayModeProps) {
  const store = usePlayStore(pc, block);
  const { state, change } = store;
  const [view, setView] = useState<View>("turn");
  const [part, setPart] = useState<PlayPart>("action");
  const [openId, setOpenId] = useState<string | null>(null);
  const [sheet, setSheet] = useState<"hp" | "rest" | null>(null);
  const [mode, setMode] = useState<D20Mode>("normal");
  const [result, setResult] = useState<Result | null>(null);
  const board = boardOf(tree, block);
  const lucky = block.pools.find((p) => p.reroll) ?? null;
  const conMod = stats ? abilityMod(stats.abilities.con) : 0;

  const d20 = (bonus: number): D20Roll => {
    const r = rollD20(roll, { bonus, mode });
    setMode("normal");
    return r;
  };

  /** Show an attack roll. A natural 20 hits and a natural 1 misses without asking. */
  const showAttack = (row: PlayRow, r: D20Roll, s: PlayState) => {
    if (r.natural === 20) return land(row, r, s, true);
    setResult({
      kind: "attack",
      row,
      d20: r,
      outcome: r.natural === 1 ? "miss" : null,
      damage: null,
    });
    change(s);
  };

  const land = (row: PlayRow, r: D20Roll, s: PlayState, crit: boolean) => {
    const dice = playDice(row, { castAt: null, extra: false, crit });
    setResult({
      kind: "attack",
      row,
      d20: r,
      outcome: crit ? "crit" : "hit",
      damage: dice && rollDice(roll, dice),
    });
    change(attackLanded(row, s, crit));
  };

  const use = (row: PlayRow, { payment, amount, extra }: Choices) => {
    const crit = row.spec?.afterMeleeHit === true && state.meleeHit === "crit";
    const { state: next, castAt } = usePlay(row, state, { payment, amount });
    setOpenId(null);
    if (row.spec?.attack) return showAttack(row, d20(row.spec.attack.bonus), next);
    change(next);
    const dice = playDice(row, { castAt, extra, crit });
    if (dice) setResult({ kind: "dice", row, roll: rollDice(roll, dice), castAt, crit });
    else if (row.spec?.amount) setResult({ kind: "heal", name: row.name, total: amount });
    else {
      const at = castAt === null ? "" : ` (${ordinal(castAt)} level)`;
      setResult({ kind: "note", text: `${row.name}${at}: used.` });
    }
  };

  const useLucky = () => {
    if (!lucky || !result || !("d20" in result)) return;
    const next = {
      ...state,
      pools: { ...state.pools, [lucky.id]: state.pools[lucky.id] - 1 },
    };
    const r = addAdvantage(roll, result.d20);
    if (result.kind === "attack") return showAttack(result.row, r, next);
    change(next);
    setResult({ ...result, d20: r });
  };

  const applyHp = (what: HpChange, amount: number) => {
    setSheet(null);
    if (what === "heal") return change(heal(block, state, amount));
    if (what === "temp") return change(gainTemp(state, amount));
    const { state: next, saveDc } = takeDamage(state, amount);
    change(next);
    if (saveDc !== null && next.concentration)
      setResult({ kind: "concentration", spell: next.concentration.name, dc: saveDc });
    else if (state.concentration && !next.concentration)
      setResult({ kind: "note", text: `0 HP: ${state.concentration.name} ends.` });
  };

  const concentrationSave = (dc: number, spell: string) => {
    const r = d20(stats?.saves.con ?? conMod);
    const kept = r.total >= dc;
    setResult({
      kind: "check",
      name: `CON save, DC ${dc}: ${spell} ${kept ? "holds" : "ends"}`,
      d20: r,
    });
    if (!kept) change({ ...state, concentration: null });
  };

  const deathSave = () => {
    const r = d20(0);
    const { successes, failures } = state.deathSaves;
    setResult({ kind: "check", name: "Death save", d20: r });
    if (r.natural === 20) return change(setHp(block, state, 1));
    const pass = r.natural >= 10;
    change({
      ...state,
      deathSaves: {
        successes: Math.min(3, successes + (pass ? 1 : 0)),
        failures: Math.min(3, failures + (pass ? 0 : r.natural === 1 ? 2 : 1)),
      },
    });
  };

  const takeShortRest = (diceSpent: number[]) => {
    const rolls = block.hitDice.flatMap((h, i) =>
      Array.from({ length: diceSpent[i] }, () => Math.max(1, roll(h.die) + conMod)),
    );
    const healed = rolls.reduce((a, b) => a + b, 0);
    change(shortRest(block, state, { diceSpent, healed }));
    setSheet(null);
    setResult({
      kind: "note",
      text:
        healed > 0 ? `Short rest: ${healed} HP back (${rolls.join(" + ")}).` : "Short rest taken.",
    });
  };

  const max = maxHp(block, state);
  const usedCount = (p: PlayPart) => (p !== "free" && state.used[p] ? " ✓" : "");
  return (
    <Column gap={3} className="pm-board">
      <div className="pm-top">
        <Row gap={2} align="center">
          <Button size="lg" onClick={() => setSheet("hp")} className="pm-hp">
            HP {state.hp}/{max}
            {state.temp > 0 && ` +${state.temp}`}
          </Button>
          {stats && (
            <span className="pm-facts">
              AC {stats.ac}
              {stats.spellcasting[0] && ` · DC ${stats.spellcasting[0].saveDc}`}
            </span>
          )}
          <Button onClick={() => setSheet("rest")}>Rest</Button>
        </Row>
        <ProgressBar
          value={state.hp / max}
          label="HP"
          size="sm"
          tone={state.hp > max / 2 ? "ok" : state.hp > max / 4 ? "warn" : "err"}
        />
        <Row gap={3} align="center" wrap>
          {block.slots.map((count, i) => (
            <span key={ordinal(i + 1)} className="pm-slots">
              {ordinal(i + 1)}
              <Pips
                count={count}
                spent={count - state.slots[i]}
                label={`${ordinal(i + 1)}-level slots`}
                onChange={(spent) =>
                  change({
                    ...state,
                    slots: state.slots.map((x, j) => (j === i ? count - spent : x)),
                  })
                }
              />
            </span>
          ))}
          {state.concentration && (
            <span className="pm-conc">
              <Badge hue="var(--ui-hue-plum)">{state.concentration.name}</Badge>
              <Button
                size="sm"
                variant="ghost"
                aria-label={`End ${state.concentration.name}`}
                onClick={() => change({ ...state, concentration: null })}
              >
                End
              </Button>
            </span>
          )}
        </Row>
      </div>
      {board.problem && <Notice tone="err">Play mode: {board.problem}.</Notice>}
      {state.hp === 0 && (
        <Notice tone="err">
          <Column gap={2}>
            <strong>
              {state.deathSaves.failures >= 3
                ? "Three failed death saves."
                : state.deathSaves.successes >= 3
                  ? "Stable at 0 HP."
                  : "At 0 HP: roll a death save each turn."}
            </strong>
            <Row gap={3} align="center" wrap>
              Passed
              <Pips
                count={3}
                spent={state.deathSaves.successes}
                label="Death saves passed"
                onChange={(successes) =>
                  change({ ...state, deathSaves: { ...state.deathSaves, successes } })
                }
              />
              Failed
              <Pips
                count={3}
                spent={state.deathSaves.failures}
                label="Death saves failed"
                onChange={(failures) =>
                  change({ ...state, deathSaves: { ...state.deathSaves, failures } })
                }
              />
              <Button size="sm" onClick={deathSave}>
                Roll it
              </Button>
            </Row>
          </Column>
        </Notice>
      )}
      {state.effects.map((e) => (
        <Notice
          key={e}
          size="sm"
          dismissLabel="End it"
          onDismiss={() => change({ ...state, effects: state.effects.filter((x) => x !== e) })}
        >
          {e}
        </Notice>
      ))}
      <Tabs<View>
        variant="segmented"
        label="Play mode"
        items={[
          { value: "turn", label: "Turn" },
          { value: "counts", label: "Counts" },
          { value: "checks", label: "Checks" },
          { value: "items", label: "Items" },
        ]}
        selected={view}
        onPick={(v) => v && setView(v)}
      />
      {view === "turn" && (
        <>
          <Tabs
            label="Part of the turn"
            items={PARTS.map((x) => ({ value: x.value, label: x.label + usedCount(x.value) }))}
            selected={part}
            onPick={(v) => {
              if (!v) return;
              setPart(v);
              setOpenId(null);
            }}
          />
          <PlayRows
            rows={board.rows.filter((r) => r.part === part)}
            state={state}
            openId={openId}
            onOpen={setOpenId}
            mode={mode}
            onMode={setMode}
            onUse={use}
            onHitSaid={() => change({ ...state, meleeHit: "hit" })}
          />
          {part === "free" && board.tips.length > 0 && (
            <ul className="pg-lines">
              {board.tips.map((t) => (
                <li key={t}>
                  <InlineMd md={t} />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
      {view === "counts" && (
        <CountsPanel
          block={block}
          state={state}
          onChange={change}
          onStartFresh={() => {
            store.startFresh();
            setResult(null);
          }}
        />
      )}
      {view === "checks" && (
        <ChecksPanel
          block={block}
          stats={stats}
          mode={mode}
          onMode={setMode}
          onRoll={(name, bonus) => setResult({ kind: "check", name, d20: d20(bonus) })}
        />
      )}
      {view === "items" && <ItemsPanel state={state} onChange={change} />}
      <div className="pm-bottom">
        <div aria-live="polite">
          {result && (
            <ResultView
              result={result}
              luckyLeft={lucky ? state.pools[lucky.id] : 0}
              onLucky={useLucky}
              onHit={() => result.kind === "attack" && land(result.row, result.d20, state, false)}
              onMiss={() => result.kind === "attack" && setResult({ ...result, outcome: "miss" })}
              onHealMe={(n) => {
                change(heal(block, state, n));
                setResult({ kind: "note", text: `${n} HP healed.` });
              }}
              onSave={concentrationSave}
              onKept={() => setResult(null)}
              onLost={() => {
                change({ ...state, concentration: null });
                setResult(null);
              }}
            />
          )}
        </div>
        <Row gap={2}>
          <Button
            disabled={!store.canUndo}
            onClick={() => {
              store.undo();
              setResult(null);
            }}
          >
            Undo
          </Button>
          <Button
            variant="primary"
            className="pm-row-main"
            onClick={() => {
              change(newTurn(state));
              setResult(null);
              setOpenId(null);
              setView("turn");
              setPart("action");
            }}
          >
            New turn
          </Button>
        </Row>
      </div>
      {sheet === "hp" && (
        <HpSheet block={block} state={state} onApply={applyHp} onClose={() => setSheet(null)} />
      )}
      {sheet === "rest" && (
        <RestSheet
          block={block}
          state={state}
          onShort={takeShortRest}
          onLong={() => {
            change(longRest(block, state));
            setSheet(null);
            setResult({ kind: "note", text: "Long rest: everything is back." });
          }}
          onClose={() => setSheet(null)}
        />
      )}
    </Column>
  );
}
