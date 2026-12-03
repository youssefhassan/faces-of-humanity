"use client";

import { useEffect, useSyncExternalStore } from "react";

/**
 * Portraits are fetched and decoded before a round starts. Without this a face
 * the reader has already seen paints at once from the cache while a new one
 * is still arriving, and the delay gives the answer away.
 */

const done = new Set<string>();
const started = new Map<string, HTMLImageElement>();
const listeners = new Set<() => void>();
let version = 0;

function finish(url: string) {
  done.add(url);
  version += 1;
  listeners.forEach((listener) => listener());
}

export function preload(urls: string[]) {
  for (const url of urls) {
    if (started.has(url)) continue;
    const img = new Image();
    // Kept in the map so the decoded picture stays in memory.
    started.set(url, img);
    img.src = url;
    // A portrait that fails to load must not hold the round up forever.
    img.decode().then(
      () => finish(url),
      () => finish(url)
    );
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function usePreloaded(urls: string[]): { ready: boolean; loaded: number; total: number } {
  const key = urls.join("|");
  useEffect(() => {
    if (key) preload(key.split("|"));
  }, [key]);
  const seen = useSyncExternalStore(
    subscribe,
    () => version,
    () => 0
  );
  // `seen` changes whenever a portrait finishes, which re-runs the count below.
  void seen;
  const list = key ? key.split("|") : [];
  const loaded = list.filter((url) => done.has(url)).length;
  return { ready: loaded === list.length, loaded, total: list.length };
}
