// Play mode's other tabs: Counts (every tracker, set by hand), Checks (saves, skills and
// ability checks to roll) and Items (gear and coin).

import { useState } from "react";
import {
  Button,
  Card,
  Chip,
  Column,
  Field,
  IconButton,
  Row,
  SearchInput,
  Stepper,
  TextInput,
} from "jeff-ui";
import { COINS, type Item, type PlayBlock } from "./play-block.js";
import { ABILITY_KEYS, SKILLS, type PcStats } from "./guide-file.js";
import { ordinal, signed } from "./play-result.js";
import { ModePicker } from "./PlayRows.js";
import { Sheet, wholeNumber } from "./PlaySheets.js";
import {
  abilityMod,
  maxHp,
  setHp,
  setMaxHpChange,
  type D20Mode,
  type PlayState,
} from "./play-state.js";

interface PanelProps {
  block: PlayBlock;
  state: PlayState;
  onChange: (next: PlayState) => void;
}

const replaceAt = (xs: readonly number[], at: number, value: number): number[] =>
  xs.map((x, i) => (i === at ? value : x));

export function CountsPanel({
  block,
  state,
  onChange,
  onStartFresh,
}: PanelProps & { onStartFresh: () => void }) {
  const [asking, setAsking] = useState(false);
  const usedChip = (key: keyof PlayState["used"], label: string) => (
    <Chip
      pressed={state.used[key]}
      onToggle={() => onChange({ ...state, used: { ...state.used, [key]: !state.used[key] } })}
    >
      {label}
    </Chip>
  );
  return (
    <Column gap={3}>
      <Card title="Used this turn">
        <Row gap={2} wrap>
          {usedChip("action", "Action")}
          {usedChip("bonus", "Bonus action")}
          {usedChip("reaction", "Reaction")}
          {usedChip("slot", "Spell slot")}
        </Row>
      </Card>
      <Card title="HP">
        <Column gap={2}>
          <Stepper
            label="HP"
            value={state.hp}
            step={1}
            max={maxHp(block, state)}
            onChange={(n) => onChange(setHp(block, state, n))}
          />
          <Stepper
            label="Temporary HP"
            value={state.temp}
            step={1}
            onChange={(temp) => onChange({ ...state, temp })}
          />
          <Stepper
            label="Max HP"
            value={maxHp(block, state)}
            step={1}
            min={1}
            onChange={(n) => onChange(setMaxHpChange(block, state, n - block.hp))}
          />
          {block.hitDice.map((h, i) => (
            <Stepper
              key={h.die}
              label={`Hit dice, d${h.die}`}
              value={state.hitDice[i]}
              step={1}
              max={h.count}
              onChange={(n) => onChange({ ...state, hitDice: replaceAt(state.hitDice, i, n) })}
            />
          ))}
        </Column>
      </Card>
      <Card title="Spell slots left">
        <Column gap={2}>
          {block.slots.map((max, i) => (
            <Stepper
              key={ordinal(i + 1)}
              label={`${ordinal(i + 1)} level (of ${max})`}
              value={state.slots[i]}
              step={1}
              max={max}
              onChange={(n) => onChange({ ...state, slots: replaceAt(state.slots, i, n) })}
            />
          ))}
        </Column>
      </Card>
      <Card title="Powers left">
        <Column gap={2}>
          {block.pools.map((p) => (
            <Stepper
              key={p.id}
              label={`${p.name} (of ${p.max})`}
              value={state.pools[p.id]}
              step={1}
              max={p.max}
              onChange={(n) => onChange({ ...state, pools: { ...state.pools, [p.id]: n } })}
            />
          ))}
        </Column>
      </Card>
      <Button block onClick={() => setAsking(true)}>
        Start fresh…
      </Button>
      {asking && (
        <Sheet title="Start fresh?" onClose={() => setAsking(false)}>
          <Column gap={3}>
            <p className="pm-text">
              Every count goes back to full, and your items and coins go back to the guide’s list.
              Changes you made to them on this phone are lost.
            </p>
            <Button
              variant="danger"
              block
              onClick={() => {
                onStartFresh();
                setAsking(false);
              }}
            >
              Start fresh
            </Button>
          </Column>
        </Sheet>
      )}
    </Column>
  );
}

export function ChecksPanel({
  block,
  stats,
  mode,
  onMode,
  onRoll,
}: {
  block: PlayBlock;
  stats: PcStats | null;
  mode: D20Mode;
  onMode: (m: D20Mode) => void;
  onRoll: (name: string, bonus: number) => void;
}) {
  const button = (name: string, label: string, bonus: number) => (
    <Button key={name} onClick={() => onRoll(name, bonus)}>
      {label} {signed(bonus)}
    </Button>
  );
  return (
    <Column gap={3}>
      <ModePicker mode={mode} onMode={onMode} />
      <Button block onClick={() => onRoll("Initiative", block.initiative)}>
        Initiative {signed(block.initiative)}
      </Button>
      {stats && (
        <>
          <Card title="Saves">
            <div className="pm-grid pm-grid-3">
              {ABILITY_KEYS.map((a) =>
                button(`${a.toUpperCase()} save`, a.toUpperCase(), stats.saves[a]),
              )}
            </div>
          </Card>
          <Card title="Skills">
            <div className="pm-grid">
              {SKILLS.map((s) => button(s.label, s.label, stats.skills[s.key]))}
            </div>
          </Card>
          <Card title="Ability checks">
            <div className="pm-grid pm-grid-3">
              {ABILITY_KEYS.map((a) =>
                button(`${a.toUpperCase()} check`, a.toUpperCase(), abilityMod(stats.abilities[a])),
              )}
            </div>
          </Card>
        </>
      )}
    </Column>
  );
}

const sameName = (a: string, b: string) => a.trim().toLowerCase() === b.trim().toLowerCase();

/** Add to the count of an item already carried, or put a new one first in the list. */
export function withItem(items: readonly Item[], { name, count }: Omit<Item, "note">): Item[] {
  return items.some((i) => sameName(i.name, name))
    ? items.map((i) => (sameName(i.name, name) ? { ...i, count: i.count + count } : i))
    : [{ name: name.trim(), count, note: "" }, ...items];
}

export function ItemsPanel({ state, onChange }: Omit<PanelProps, "block">) {
  const [query, setQuery] = useState("");
  const [name, setName] = useState("");
  const [countText, setCountText] = useState("1");
  const count = wholeNumber(countText);
  const ready = name.trim() !== "" && count !== null && count > 0;
  const setItems = (items: Item[]) => onChange({ ...state, items });
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const shown = state.items.filter((i) =>
    words.every((w) => `${i.name} ${i.note}`.toLowerCase().includes(w)),
  );
  return (
    <Column gap={3}>
      <Card title="Coins">
        <div className="pm-coins">
          {COINS.map((c) => (
            <Field key={c} label={c}>
              <TextInput
                inputMode="numeric"
                value={String(state.coins[c])}
                onChange={(v) => {
                  const n = v.trim() === "" ? 0 : wholeNumber(v);
                  if (n !== null) onChange({ ...state, coins: { ...state.coins, [c]: n } });
                }}
              />
            </Field>
          ))}
        </div>
      </Card>
      <Card title="Add an item">
        <form
          className="pm-add"
          onSubmit={(e) => {
            e.preventDefault();
            if (!ready) return;
            setItems(withItem(state.items, { name, count }));
            setName("");
            setCountText("1");
          }}
        >
          <Field label="Name">
            <TextInput value={name} onChange={setName} />
          </Field>
          <Field label="Count">
            <TextInput inputMode="numeric" value={countText} onChange={setCountText} />
          </Field>
          <Button type="submit" variant="primary" disabled={!ready}>
            Add
          </Button>
        </form>
      </Card>
      <SearchInput label="Find an item" value={query} onChange={setQuery} />
      {shown.length === 0 && <p className="pm-text">No items match.</p>}
      <ul className="pm-rows">
        {shown.map((i) => (
          <li key={i.name} className="pm-row">
            <Row gap={2} align="center">
              <div className="pm-row-main">
                <Stepper
                  className="pm-item"
                  label={
                    <>
                      {i.name}
                      {i.note && <span className="pm-text pm-note">{i.note}</span>}
                    </>
                  }
                  ariaLabel={i.name}
                  value={i.count}
                  step={1}
                  onChange={(n) =>
                    setItems(state.items.map((x) => (x.name === i.name ? { ...x, count: n } : x)))
                  }
                />
              </div>
              <IconButton
                label={`Remove ${i.name}`}
                onClick={() => setItems(state.items.filter((x) => x.name !== i.name))}
              >
                ×
              </IconButton>
            </Row>
          </li>
        ))}
      </ul>
    </Column>
  );
}
