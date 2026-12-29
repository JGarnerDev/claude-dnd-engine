// Play mode's state in this browser: saved after every change, one entry per PC, with an
// undo for the visit. Nothing is sent anywhere. Blocked storage keeps it in memory.

import { useState } from "react";
import type { PlayBlock } from "./play-block.js";
import { freshState, loadText, saveText, type PlayState } from "./play-state.js";

const UNDO_STEPS = 50;

function read(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function write(key: string, text: string): void {
  try {
    localStorage.setItem(key, text);
  } catch {
    /* kept in memory */
  }
}

export function usePlayStore(pc: string, block: PlayBlock) {
  const key = `player-guide/${pc}/play`;
  const [state, setState] = useState(() => loadText(block, read(key)));
  const [past, setPast] = useState<PlayState[]>([]);
  const put = (next: PlayState) => {
    setState(next);
    write(key, saveText(next));
  };
  const change = (next: PlayState) => {
    setPast([...past.slice(1 - UNDO_STEPS), state]);
    put(next);
  };
  return {
    state,
    change,
    startFresh: () => change(freshState(block)),
    canUndo: past.length > 0,
    undo: () => {
      const last = past[past.length - 1];
      if (!last) return;
      setPast(past.slice(0, -1));
      put(last);
    },
  };
}

export type PlayStore = ReturnType<typeof usePlayStore>;

export type GuideMode = "guide" | "play";

/** Which side of a guide is open, remembered per PC. */
export function useGuideMode(pc: string) {
  const key = `player-guide/${pc}/mode`;
  const [mode, setMode] = useState<GuideMode>(() => (read(key) === "play" ? "play" : "guide"));
  return {
    mode,
    setMode: (next: GuideMode) => {
      setMode(next);
      write(key, next);
    },
  };
}
