"use client";
/* eslint-disable @next/next/no-img-element */

import { useState } from "react";
import type { Face } from "@/lib/faceTypes";

/** The thesis as a slider: the faces never change, only how well the viewer resolves them. */
export function BlurDemo({ faces }: { faces: Face[] }) {
  const [exposure, setExposure] = useState(12);
  const blur = ((100 - exposure) / 100) * 9;
  const grey = (100 - exposure) / 100;
  const caption =
    exposure < 34
      ? "Faces you rarely see: a group."
      : exposure < 75
        ? "With practice: some of them start to stand apart."
        : "Faces you know: nine people.";

  return (
    <figure className="blur-demo">
      <div className="blur-grid">
        {faces.map((f) => (
          <img
            key={f.id}
            src={f.url}
            alt=""
            style={{ filter: `blur(${blur.toFixed(1)}px) grayscale(${grey.toFixed(2)})` }}
          />
        ))}
      </div>
      <figcaption className="flex flex-col gap-1">
        <label className="small flex flex-col" style={{ fontSize: 13, color: "var(--ink)" }}>
          <span aria-live="polite">{caption}</span>
          <input
            type="range"
            min={0}
            max={100}
            value={exposure}
            aria-label="Exposure"
            onChange={(e) => setExposure(Number(e.target.value))}
          />
        </label>
        <span className="small flex justify-between">
          <span>Little exposure</span>
          <span>Drag</span>
          <span>A lot</span>
        </span>
        <span className="small">
          An illustration, not a simulation: nobody sees a literal blur. What is lost is the
          ability to tell people apart.
        </span>
      </figcaption>
    </figure>
  );
}
