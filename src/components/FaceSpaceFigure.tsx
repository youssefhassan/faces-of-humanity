"use client";

import { useState } from "react";

// A fixed scatter so the figure is identical on every load.
function scatter(seed: number, n: number): [number, number][] {
  let a = seed;
  const rand = () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  // Sum of uniforms: roughly bell-shaped, between -1 and 1.
  const bell = () => (rand() + rand() + rand() - 1.5) / 1.5;
  return Array.from({ length: n }, () => [bell(), bell()] as [number, number]);
}

const FAMILIAR = scatter(7, 34);
const UNFAMILIAR = scatter(21, 34);
const W = 720;
const H = 380;

type View = "yours" | "theirs";

/**
 * Valentine's "face space" as a toy picture. Both clouds hold equally varied faces.
 * Which one looks crowded depends only on the measures the viewer brings.
 */
export function FaceSpaceFigure() {
  const [view, setView] = useState<View>("yours");
  const wide = 150;
  const tight = 30;
  const left = { cx: 200, spread: view === "yours" ? wide : tight };
  const right = { cx: 520, spread: view === "yours" ? tight : wide };

  return (
    <figure className="figure">
      <p className="fig-title">The same faces, measured two ways</p>
      <div className="seg" role="group" aria-label="Whose measures">
        <button aria-pressed={view === "yours"} onClick={() => setView("yours")}>
          The measures you learned
        </button>
        <button aria-pressed={view === "theirs"} onClick={() => setView("theirs")}>
          The measures someone else learned
        </button>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: "100%", height: "auto" }} role="img"
        aria-label={
          view === "yours"
            ? "Faces you grew up among are spread far apart. Faces you rarely see are packed together."
            : "Now the faces you grew up among are packed together and the others are spread apart."
        }>
        <line x1={24} y1={H - 44} x2={W - 24} y2={H - 44} stroke="#c9c9c2" />
        <line x1={W / 2} y1={20} x2={W / 2} y2={H - 44} stroke="#c9c9c2" strokeDasharray="3 5" />
        {FAMILIAR.map(([x, y], i) => (
          <circle
            key={`f${i}`}
            r={6}
            fill="#141414"
            style={{
              transform: `translate(${left.cx + x * left.spread}px, ${170 + y * left.spread * 0.85}px)`,
              transition: "transform 900ms cubic-bezier(0.65, 0, 0.35, 1)",
            }}
          />
        ))}
        {UNFAMILIAR.map(([x, y], i) => (
          <circle
            key={`u${i}`}
            r={6}
            fill="#1f3fd6"
            style={{
              transform: `translate(${right.cx + x * right.spread}px, ${170 + y * right.spread * 0.85}px)`,
              transition: "transform 900ms cubic-bezier(0.65, 0, 0.35, 1)",
            }}
          />
        ))}
        <text x={200} y={H - 16} textAnchor="middle" fontSize={15} fill="#141414" fontFamily="var(--font-code), monospace">
          Faces you grew up among
        </text>
        <text x={520} y={H - 16} textAnchor="middle" fontSize={15} fill="#1f3fd6" fontFamily="var(--font-code), monospace">
          Faces you rarely saw
        </text>
      </svg>
      <figcaption>
        {view === "yours"
          ? "Each dot is one face. Dots far apart are easy to tell apart; dots packed together get confused. On the measures you learned, the faces you rarely saw sit in a tight knot."
          : "Nothing about the faces changed. A viewer raised among the blue faces learned measures that pull those apart, and to that viewer it is your familiar faces that crowd together."}{" "}
        A drawing of the idea, not data. After Valentine (1991).
      </figcaption>
    </figure>
  );
}
