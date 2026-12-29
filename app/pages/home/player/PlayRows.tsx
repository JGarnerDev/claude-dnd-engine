// Play mode's rows: one per play, for one part of the turn. Tapping a row opens its
// rules, and whatever there is to choose (slot, advantage, how much to heal); the button
// at its right uses it straight away, or says why it can't be used.

import { useState } from "react";
import { Badge, Button, Chip, Column, Row, RowButton, Stepper, Tabs } from "jeff-ui";
import { InlineMd } from "../session/MarkdownView.js";
import { ItemText } from "./GuidePlays.js";
import type { PlayRow } from "./play-rows.js";
import { ordinal, signed } from "./play-result.js";
import {
  blocked,
  payments,
  playDice,
  wouldEnd,
  type D20Mode,
  type Payment,
  type PlayState,
} from "./play-state.js";

export interface Choices {
  payment?: Payment;
  amount: number;
  extra: boolean;
}

export function ModePicker({ mode, onMode }: { mode: D20Mode; onMode: (m: D20Mode) => void }) {
  return (
    <Tabs
      variant="segmented"
      label="How to roll the d20"
      items={[
        { value: "disadvantage", label: "Disadv." },
        { value: "normal", label: "Normal" },
        { value: "advantage", label: "Advantage" },
      ]}
      selected={mode}
      onPick={(m) => onMode(m ?? "normal")}
    />
  );
}

/** What it rolls, as "+6 · 1d8+3 piercing", or null when it rolls nothing. */
function diceLine(row: PlayRow, castAt: number | null, extra: boolean): string | null {
  const dice = playDice(row, { castAt, extra, crit: false });
  if (!dice) return null;
  const mod = dice.mod === 0 ? "" : signed(dice.mod);
  const what = row.spec?.roll?.kind === "heal" ? "HP" : row.spec?.roll?.type;
  const hit = row.spec?.attack ? `${signed(row.spec.attack.bonus)} to hit · ` : "";
  return `${hit}${dice.count}d${dice.die}${mod} ${what}`;
}

function useWord(row: PlayRow): string {
  if (row.spec?.attack) return "Attack";
  return row.item.level !== null && !row.spec?.repeats ? "Cast" : "Use";
}

interface RowProps {
  row: PlayRow;
  state: PlayState;
  open: boolean;
  onToggle: () => void;
  mode: D20Mode;
  onMode: (m: D20Mode) => void;
  onUse: (row: PlayRow, choices: Choices) => void;
  /** The player's own dice hit: opens the smites without an attack rolled here. */
  onHitSaid: () => void;
}

function PlayRowView(p: RowProps) {
  const { row, state, open } = p;
  const { spec } = row;
  const [picked, setPicked] = useState<Payment | null>(null);
  const [amount, setAmount] = useState(5);
  const [extra, setExtra] = useState(false);
  const ways = payments(row, state);
  const payment = picked !== null && ways.includes(picked) ? picked : ways[0];
  const reason = blocked(row, state);
  const ends = wouldEnd(row, state);
  const left = spec?.pool ? (state.pools[spec.pool] ?? 0) : null;
  const spend = Math.min(amount, left ?? amount);
  const castAt = spec?.repeats
    ? (state.concentration?.slot ?? null)
    : payment === "free"
      ? row.slot
      : (payment ?? null);
  const line = diceLine(row, castAt, extra);
  const use = () => {
    p.onUse(row, { payment, amount: spend, extra });
    setPicked(null);
    setExtra(false);
  };
  // A tap that needs a choice first opens the row instead.
  const mustAsk = (spec?.amount ?? false) || ends !== null;
  const word = spec?.amount ? `Heal ${spend}` : useWord(row);
  return (
    <li className="pm-row">
      <Row gap={2} align="center">
        <RowButton
          variant="flush"
          className="pm-row-main"
          aria-expanded={open}
          onClick={p.onToggle}
          title={
            <>
              {row.name}
              {row.concentration && (
                <span className="pg-mark" title="Needs concentration">
                  <Badge hue="var(--ui-hue-plum)" size="sm">
                    C
                  </Badge>
                </span>
              )}
              {left !== null && <span className="pm-left"> {left} left</span>}
            </>
          }
          sub={line ?? spec?.note ?? <InlineMd md={row.item.detail} />}
        />
        <Button
          size="sm"
          className="pm-go"
          disabled={reason !== null}
          variant={reason === null ? "primary" : "default"}
          aria-label={reason === null ? `${useWord(row)}: ${row.name}` : `${row.name}: ${reason}`}
          onClick={mustAsk && !open ? p.onToggle : use}
        >
          {reason ?? (spec?.amount ? "Heal…" : useWord(row))}
        </Button>
      </Row>
      {open && (
        <Column gap={3} className="pm-open">
          {spec?.note && line !== null && <p className="pm-text">{spec.note}</p>}
          {spec?.attack && <ModePicker mode={p.mode} onMode={p.onMode} />}
          {ways.length > 0 && (
            <Tabs
              variant="segmented"
              label="Slot"
              items={ways.map((w) => ({
                value: String(w),
                label: w === "free" ? "Free cast" : `${ordinal(w)} slot`,
              }))}
              selected={String(payment)}
              onPick={(w) => w && setPicked(w === "free" ? "free" : Number(w))}
            />
          )}
          {spec?.extra && (
            <Chip pressed={extra} onToggle={() => setExtra(!extra)}>
              {spec.extra.label}: +{spec.extra.count}d{spec.roll?.die}
            </Chip>
          )}
          {spec?.amount && left !== null && left > 0 && (
            <Stepper
              label="HP to restore"
              value={spend}
              step={1}
              min={1}
              max={left}
              onChange={setAmount}
            />
          )}
          {ends && !reason && <p className="pm-warn">This ends {ends}, your concentration.</p>}
          {reason === null ? (
            <Button variant="primary" block onClick={use}>
              {ends ? `${word}, ending ${ends}` : word}
            </Button>
          ) : (
            reason === "Hit first" && (
              <Button block onClick={p.onHitSaid}>
                I hit with a melee weapon
              </Button>
            )
          )}
          <ItemText item={row.item} />
        </Column>
      )}
    </li>
  );
}

export function PlayRows({
  rows,
  ...p
}: { rows: readonly PlayRow[]; openId: string | null; onOpen: (id: string | null) => void } & Omit<
  RowProps,
  "row" | "open" | "onToggle"
>) {
  const { openId, onOpen, ...rest } = p;
  return (
    <ul className="pm-rows">
      {rows.map((row) => (
        <PlayRowView
          key={row.id}
          row={row}
          open={openId === row.id}
          onToggle={() => onOpen(openId === row.id ? null : row.id)}
          {...rest}
        />
      ))}
    </ul>
  );
}
