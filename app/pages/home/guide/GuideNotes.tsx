// The guide's side panels (jeff-ui-native NotePanel): in Notes, "To do" is a checklist
// whose done marks the caller keeps; every other group, and every Roleplay character,
// is a list of folding reminders in the `hue` given (detail, then sub-bullets as a list). Each panel's heading folds its
// whole list; `start` says whether it starts open or folded.

import { Badge, Column, hues, List, NoteItem, NotePanel, Text, useTheme } from "jeff-ui-native";
import type { NotePanelData } from "../player/guide-notes.js";
import type { StoredSet } from "../player/stored-set.js";
import { InlineText } from "./InlineText.js";

export const NOTE_HUE = hues.sky;
export const ROLEPLAY_HUE = hues.rose;

/** How a panel starts: open, or folded to its heading and count. */
export type PanelStart = "open" | "folded";

function Panel({
  panel,
  done,
  hue,
  start,
}: {
  panel: NotePanelData;
  done: StoredSet;
  hue: string;
  start: PanelStart;
}) {
  const theme = useTheme();
  const { checklist, notes } = panel;
  const left = checklist ? notes.filter((n) => !done.has(n.id)).length : notes.length;
  return (
    <NotePanel
      title={panel.title}
      count={left}
      hue={checklist ? theme.ok : hue}
      folds
      defaultOpen={start === "open"}
    >
      {notes.map((n) => (
        <NoteItem
          key={n.id}
          title={n.lead}
          checked={checklist ? done.has(n.id) : undefined}
          onCheck={(on) => done.set(n.id, on)}
          tag={n.atTable ? <Badge hue={hues.amber}>at the table</Badge> : undefined}
        >
          {n.detail || n.bullets.length > 0 ? (
            <Column gap={1}>
              {!!n.detail && (
                <Text size="sm">
                  <InlineText md={n.detail} />
                </Text>
              )}
              {n.bullets.length > 0 && (
                <List>
                  {n.bullets.map((b, k) => (
                    <Text key={k} size="sm">
                      <InlineText md={b} />
                    </Text>
                  ))}
                </List>
              )}
            </Column>
          ) : undefined}
        </NoteItem>
      ))}
    </NotePanel>
  );
}

/** `done` holds the ids of ticked to-dos (`useStoredSet`). */
export function GuideNotes({
  panels,
  done,
  hue = NOTE_HUE,
  start,
}: {
  panels: readonly NotePanelData[];
  done: StoredSet;
  hue?: string;
  start: PanelStart;
}) {
  return panels.map((p) => <Panel key={p.title} panel={p} done={done} hue={hue} start={start} />);
}
