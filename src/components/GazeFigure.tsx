"use client";

import { useState } from "react";

type Pattern = "triangle" | "centre";

const SPOTS: Record<Pattern, { x: number; y: number; r: number }[]> = {
  triangle: [
    { x: 118, y: 150, r: 34 },
    { x: 202, y: 150, r: 34 },
    { x: 160, y: 262, r: 30 },
  ],
  centre: [{ x: 160, y: 196, r: 46 }],
};

/** Where the eyes rest while learning a face: two patterns reported by Blais et al. (2008). */
export function GazeFigure() {
  const [pattern, setPattern] = useState<Pattern>("triangle");
  return (
    <figure className="figure">
      <p className="fig-title">Two ways of looking at the same face</p>
      <div className="seg" role="group" aria-label="Looking pattern">
        <button aria-pressed={pattern === "triangle"} onClick={() => setPattern("triangle")}>
          Eyes and mouth
        </button>
        <button aria-pressed={pattern === "centre"} onClick={() => setPattern("centre")}>
          Centre of the face
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-x-10 gap-y-4">
        <svg viewBox="0 0 320 380" style={{ width: "100%", maxWidth: 300, height: "auto" }} role="img"
          aria-label={
            pattern === "triangle"
              ? "A face outline with gaze resting on each eye and on the mouth"
              : "A face outline with gaze resting on the nose, in the centre"
          }>
          <defs>
            <radialGradient id="gaze">
              <stop offset="0%" stopColor="#1f3fd6" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#1f3fd6" stopOpacity="0" />
            </radialGradient>
          </defs>
          <path d="M160 28c62 0 104 46 104 124 0 92-46 196-104 196S56 244 56 152C56 74 98 28 160 28Z" fill="#fff" stroke="#141414" strokeWidth="2.5" />
          <path d="M92 150q26-20 52 0q-26 16-52 0ZM176 150q26-20 52 0q-26 16-52 0Z" fill="none" stroke="#141414" strokeWidth="2.5" />
          <circle cx="118" cy="150" r="6" fill="#141414" />
          <circle cx="202" cy="150" r="6" fill="#141414" />
          <path d="M88 122q28-16 58-4M174 118q30-12 58 4" fill="none" stroke="#141414" strokeWidth="3" strokeLinecap="round" />
          <path d="M160 158v46q-18 6-14 16q14 8 28 0q4-10-14-16" fill="none" stroke="#141414" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M122 262q38 22 76 0M122 262q38-12 76 0" fill="none" stroke="#141414" strokeWidth="2.5" strokeLinejoin="round" />
          {SPOTS[pattern].map((s, i) => (
            <circle key={`${pattern}-${i}`} cx={s.x} cy={s.y} r={s.r} fill="url(#gaze)">
              <animate attributeName="r" from={s.r * 0.4} to={s.r} dur="0.5s" fill="freeze" />
            </circle>
          ))}
        </svg>
        <p style={{ flex: "1 1 260px", fontSize: 19, lineHeight: 1.5, maxWidth: "36ch" }}>
          {pattern === "triangle"
            ? "The gaze hops between the two eyes and the mouth, landing on each feature in turn."
            : "The gaze settles near the nose and takes in the eyes and mouth from there, without looking straight at them."}
        </p>
      </div>
      <figcaption>
        A drawing of the two patterns, not a recording. Both groups in the study recognised faces
        equally well: these are two routes to the same skill.
      </figcaption>
    </figure>
  );
}
