"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useState } from "react";

/**
 * A portrait that lies face down until `open`, then turns over. Every card of a
 * round is opened by the same flag, so they all turn at once and none of them
 * can arrive before the others.
 */
export function FlipFace(props: {
  src?: string;
  alt?: string;
  open: boolean;
  className?: string;
  /** Shown on the face of the card in place of a single portrait. */
  children?: React.ReactNode;
}) {
  return (
    <span className={`flip${props.open ? " is-open" : ""}`}>
      <span className="flip-inner">
        <span className="flip-back" aria-hidden="true" />
        <span className="flip-front">
          {props.children ?? (
            <img
              src={props.src}
              alt={props.open ? (props.alt ?? "") : ""}
              className={props.className ?? "portrait"}
              decoding="sync"
            />
          )}
        </span>
      </span>
    </span>
  );
}

/**
 * Portraits shown one after another in the same spot. All of them are in the
 * page from the start. The new one fades in on top of the one before it, which
 * stays put underneath, so there is never a frame with no face in it and the
 * picture never changes size.
 */
export function FaceDeck(props: { urls: string[]; current: string; alt: string; mirror?: boolean }) {
  const [pair, setPair] = useState<{ top: string; under: string | null }>({
    top: props.current,
    under: null,
  });
  if (pair.top !== props.current) setPair({ top: props.current, under: pair.top });
  return (
    <span className={`deck${props.mirror ? " mirror" : ""}${pair.under ? " fade" : ""}`}>
      {props.urls.map((url) => (
        <img
          key={url}
          src={url}
          alt={url === pair.top ? props.alt : ""}
          className={`portrait${url === pair.top ? " top" : url === pair.under ? " under" : ""}`}
          decoding="sync"
        />
      ))}
    </span>
  );
}

/**
 * True shortly after `ready` turns true for this `key`. The short wait lets the
 * cards paint face down first, so the turn is seen.
 */
export function useFlipOpen(key: string, ready: boolean): boolean {
  const [opened, setOpened] = useState<string | null>(null);
  useEffect(() => {
    if (!ready) return;
    const timer = window.setTimeout(() => setOpened(key), 120);
    return () => window.clearTimeout(timer);
  }, [key, ready]);
  return ready && opened === key;
}

/** How long a card takes to turn. Timed rounds add this to their first face. */
export const FLIP_MS = 520;

export function LoadingNote({ loaded, total }: { loaded: number; total: number }) {
  return (
    <p className="small" role="status" aria-live="polite">
      Loading the faces, {loaded} of {total}. They all turn over together.
    </p>
  );
}
