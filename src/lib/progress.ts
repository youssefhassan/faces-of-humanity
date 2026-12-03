"use client";

import { useMemo, useSyncExternalStore } from "react";

/** One set of faces in a test, and how the reader did on it. */
export interface SetScore {
  /** Internal key of the portrait set. Never shown to the reader. */
  population: string;
  right: number;
  of: number;
  /** New faces the reader wrongly said they had seen. */
  falseAlarms?: number;
  /** A few portrait URLs that stand in for the set wherever it is shown. */
  thumbs: string[];
}

export interface Attempt {
  at: number;
  sets: SetScore[];
  /** The set the reader said looks most like the faces they grew up among. */
  home: string | null;
  faceIds: string[];
}

export interface Progress {
  baseline?: Attempt;
  retest?: Attempt;
  /** The set the training concentrates on. */
  focus?: string;
  read?: boolean;
  strip?: { eyes: number; lower: number; of: number };
  nameDrills?: number;
  lineupDrills?: number;
}

// Bumped when the portrait set was replaced: old scores point at pictures that are gone.
const KEY = "foh:progress:2";
const EVENT = "foh:progress-changed";

function readRaw(): string {
  try {
    return window.localStorage.getItem(KEY) ?? "";
  } catch {
    return "";
  }
}

export function readProgress(): Progress {
  try {
    const raw = readRaw();
    return raw ? (JSON.parse(raw) as Progress) : {};
  } catch {
    return {};
  }
}

export function saveProgress(patch: Partial<Progress>) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify({ ...readProgress(), ...patch }));
  } catch {
    // Private mode: progress simply is not remembered.
  }
  window.dispatchEvent(new Event(EVENT));
}

export function clearProgress() {
  try {
    window.localStorage.removeItem(KEY);
  } catch {
    // Nothing to clear.
  }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

/** Progress kept in this browser. Empty on the server and on first paint. */
export function useProgress(): Progress {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "");
  return useMemo(() => {
    try {
      return raw ? (JSON.parse(raw) as Progress) : {};
    } catch {
      return {};
    }
  }, [raw]);
}

export function total(attempt: Attempt): { right: number; of: number } {
  return attempt.sets.reduce(
    (sum, s) => ({ right: sum.right + s.right, of: sum.of + s.of }),
    { right: 0, of: 0 }
  );
}

/** The set to train on: the lowest score that is not the reader's home set. */
export function weakest(attempt: Attempt): SetScore {
  const others = attempt.sets.filter((s) => s.population !== attempt.home);
  const pool = others.length ? others : attempt.sets;
  return pool.reduce((low, s) => (s.right < low.right ? s : low), pool[0]);
}
