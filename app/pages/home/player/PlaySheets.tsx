// Play mode's bottom sheets: HP (damage, healing, temporary HP) and rests. They render
// at the end of the page's body, because the guide's root is a query container, which
// can trap a fixed overlay.

import { useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Button, Column, Modal, Row, Stepper, TextInput } from "jeff-ui";
import type { PlayBlock } from "./play-block.js";
import { maxHp, type PlayState } from "./play-state.js";

export function Sheet({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: ReactNode;
}) {
  return createPortal(
    <Modal title={title} onClose={onClose} sheet>
      <div className="ui-modal-body">{children}</div>
    </Modal>,
    document.body,
  );
}

/** A typed count: digits only, so "" and anything else read as null. */
export function wholeNumber(text: string): number | null {
  return /^\d{1,7}$/.test(text.trim()) ? Number(text.trim()) : null;
}

export type HpChange = "damage" | "heal" | "temp";

export function HpSheet({
  block,
  state,
  onApply,
  onClose,
}: {
  block: PlayBlock;
  state: PlayState;
  onApply: (change: HpChange, amount: number) => void;
  onClose: () => void;
}) {
  const [text, setText] = useState("");
  const amount = wholeNumber(text);
  const ready = amount !== null && amount > 0;
  const apply = (change: HpChange) => () => {
    if (ready) onApply(change, amount);
  };
  return (
    <Sheet title={`HP ${state.hp}/${maxHp(block, state)}`} onClose={onClose}>
      <Column gap={3}>
        <TextInput
          label="Amount"
          type="text"
          inputMode="numeric"
          autoFocus
          value={text}
          onChange={setText}
          invalid={text !== "" && amount === null}
        />
        <Row gap={2} equal>
          <Button variant="danger" disabled={!ready} onClick={apply("damage")}>
            Damage
          </Button>
          <Button variant="primary" disabled={!ready} onClick={apply("heal")}>
            Heal
          </Button>
          <Button disabled={!ready} onClick={apply("temp")}>
            Temp HP
          </Button>
        </Row>
        <p className="pm-text">
          Temporary HP goes first and doesn’t add up. For resistance, enter the halved damage.
        </p>
      </Column>
    </Sheet>
  );
}

export function RestSheet({
  block,
  state,
  onShort,
  onLong,
  onClose,
}: {
  block: PlayBlock;
  state: PlayState;
  onShort: (diceSpent: number[]) => void;
  onLong: () => void;
  onClose: () => void;
}) {
  const [spend, setSpend] = useState(() => block.hitDice.map(() => 0));
  const back = block.pools.filter((p) => p.rest === "short").map((p) => p.name);
  return (
    <Sheet title="Rest" onClose={onClose}>
      <Column gap={4}>
        <Column gap={3}>
          <strong>Short rest</strong>
          {block.hitDice.map((h, i) => (
            <Stepper
              key={h.die}
              label={`Spend d${h.die} hit dice (${state.hitDice[i]} left)`}
              value={spend[i]}
              step={1}
              max={state.hitDice[i]}
              onChange={(n) => setSpend(spend.map((x, j) => (j === i ? n : x)))}
            />
          ))}
          {back.length > 0 && <p className="pm-text">Gives back: {back.join(", ")}.</p>}
          <Button variant="primary" block onClick={() => onShort(spend)}>
            Take a short rest
          </Button>
        </Column>
        <Column gap={3}>
          <strong>Long rest</strong>
          <p className="pm-text">
            All HP, spell slots, powers and hit dice. Ends concentration and temporary HP.
          </p>
          <Button variant="primary" block onClick={onLong}>
            Take a long rest
          </Button>
        </Column>
      </Column>
    </Sheet>
  );
}
