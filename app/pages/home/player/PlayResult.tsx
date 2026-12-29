// The last roll or use at the bottom of Play mode, with whatever it asks next: did the
// attack hit, spend Lucky, heal yourself, hold concentration.

import type { ReactNode } from "react";
import { Button, Row } from "jeff-ui";
import { d20Text, diceText, ordinal, type Result } from "./play-result.js";

export interface ResultViewProps {
  result: Result;
  luckyLeft: number;
  onLucky: () => void;
  onHit: () => void;
  onMiss: () => void;
  onHealMe: (hp: number) => void;
  onSave: (dc: number, spell: string) => void;
  onKept: () => void;
  onLost: () => void;
}

function Line({ big, title, sub }: { big?: ReactNode; title: ReactNode; sub?: ReactNode }) {
  return (
    <div className="pm-result">
      {big !== undefined && <strong className="pm-big">{big}</strong>}
      <div>
        <div>{title}</div>
        {sub && <div className="pm-text">{sub}</div>}
      </div>
    </div>
  );
}

export function ResultView(p: ResultViewProps) {
  const { result: r } = p;
  // Lucky helps a roll that isn't already made with advantage.
  const lucky = "d20" in r && r.d20.mode !== "advantage" && p.luckyLeft > 0 && (
    <Button size="sm" onClick={p.onLucky}>
      Lucky ({p.luckyLeft})
    </Button>
  );
  if (r.kind === "note") return <Line title={r.text} />;
  if (r.kind === "check")
    return (
      <>
        <Line big={r.d20.total} title={r.name} sub={d20Text(r.d20)} />
        {/* The save is already settled in the title; Lucky there would need it judged again. */}
        {!r.name.startsWith("CON save, DC") && r.name !== "Death save" && (
          <Row gap={2}>{lucky}</Row>
        )}
      </>
    );
  if (r.kind === "concentration")
    return (
      <>
        <Line big={`DC ${r.dc}`} title={`CON save to keep ${r.spell}`} />
        <Row gap={2} equal>
          <Button size="sm" variant="primary" onClick={() => p.onSave(r.dc, r.spell)}>
            Roll it
          </Button>
          <Button size="sm" onClick={p.onKept}>
            Kept
          </Button>
          <Button size="sm" onClick={p.onLost}>
            Lost
          </Button>
        </Row>
      </>
    );
  if (r.kind === "heal")
    return (
      <>
        <Line big={r.total} title={`${r.name}: HP restored`} />
        <Button size="sm" onClick={() => p.onHealMe(r.total)}>
          Heal me
        </Button>
      </>
    );
  if (r.kind === "dice") {
    const heals = r.row.spec?.roll?.kind === "heal";
    const at = r.castAt === null ? "" : `, ${ordinal(r.castAt)} level`;
    return (
      <>
        <Line
          big={r.roll.total}
          title={`${r.row.name}${at}: ${heals ? "HP restored" : r.row.spec?.roll?.type}${r.crit ? " (crit, dice doubled)" : ""}`}
          sub={diceText(r.roll)}
        />
        {heals && (
          <Button size="sm" onClick={() => p.onHealMe(r.roll.total)}>
            Heal me
          </Button>
        )}
      </>
    );
  }
  if (r.damage)
    return (
      <Line
        big={r.damage.total}
        title={`${r.row.name}: ${r.row.spec?.roll?.type} damage${r.outcome === "crit" ? " (natural 20, dice doubled)" : ""}`}
        sub={
          <>
            {diceText(r.damage)} · {r.d20.total} to hit
            {r.row.spec?.onHit && <div>{r.row.spec.onHit}</div>}
          </>
        }
      />
    );
  return (
    <>
      <Line
        big={r.d20.total}
        title={`${r.row.name}: ${r.outcome === "miss" ? (r.d20.natural === 1 ? "natural 1, a miss" : "missed") : "does it hit?"}`}
        sub={d20Text(r.d20)}
      />
      <Row gap={2}>
        {r.outcome === null && (
          <>
            <Button size="sm" variant="primary" onClick={p.onHit}>
              It hit
            </Button>
            <Button size="sm" onClick={p.onMiss}>
              Missed
            </Button>
          </>
        )}
        {lucky}
      </Row>
    </>
  );
}
