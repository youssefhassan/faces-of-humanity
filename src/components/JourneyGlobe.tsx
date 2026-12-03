"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { geoDistance, geoGraticule10, geoInterpolate, geoOrthographic, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology } from "topojson-specification";
import type { FeatureCollection, Geometry } from "geojson";
import landTopology from "world-atlas/land-110m.json";
import { PLACES, ROUTES, STEPS } from "@/lib/journey";

const SIZE = 600;
const RADIUS = 286;
const TURN_MS = 1100;

const topology = landTopology as unknown as Topology;
const land = feature(topology, topology.objects.land) as unknown as FeatureCollection<Geometry>;
const graticule = geoGraticule10();

type LonLat = [number, number];

function ease(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function JourneyGlobe() {
  const [step, setStep] = useState(0);
  const [centre, setCentre] = useState<LonLat>(STEPS[0].centre);
  const centreRef = useRef<LonLat>(STEPS[0].centre);
  const frame = useRef(0);
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const last = STEPS.length - 1;

  const moveTo = useCallback((c: LonLat) => {
    centreRef.current = c;
    setCentre(c);
  }, []);

  const flyTo = useCallback(
    (target: LonLat) => {
      window.cancelAnimationFrame(frame.current);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) {
        moveTo(target);
        return;
      }
      const between = geoInterpolate(centreRef.current, target);
      const began = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - began) / TURN_MS);
        moveTo(between(ease(t)) as LonLat);
        if (t < 1) frame.current = window.requestAnimationFrame(tick);
      };
      frame.current = window.requestAnimationFrame(tick);
    },
    [moveTo]
  );

  const go = useCallback(
    (n: number) => {
      const next = Math.max(0, Math.min(last, n));
      setStep(next);
      flyTo(STEPS[next].centre);
    },
    [flyTo, last]
  );

  useEffect(() => () => window.cancelAnimationFrame(frame.current), []);

  const path = useMemo(() => {
    const projection = geoOrthographic()
      .scale(RADIUS)
      .translate([SIZE / 2, SIZE / 2])
      .clipAngle(90)
      .rotate([-centre[0], -centre[1]]);
    return { projection, draw: geoPath(projection) };
  }, [centre]);

  const onPointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    window.cancelAnimationFrame(frame.current);
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId) return;
    const scale = 0.28;
    const [lon, lat] = centreRef.current;
    moveTo([lon - (e.clientX - d.x) * scale, Math.max(-70, Math.min(70, lat + (e.clientY - d.y) * scale))]);
    drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
  };
  const onPointerUp = () => {
    drag.current = null;
  };

  const current = STEPS[step];

  return (
    <section className="night globe-band" aria-label="The journey, step by step">
      <div className="globe-wrap">
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          className="globe"
          role="img"
          aria-label={`Globe showing: ${current.title}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <circle cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} className="globe-sea" />
          <path d={path.draw(graticule) ?? ""} className="globe-grid" />
          <path d={path.draw(land) ?? ""} className="globe-land" />
          {ROUTES.filter((r) => r.step <= step).map((r) => {
            const d = path.draw({ type: "LineString", coordinates: r.coords });
            if (!d) return null;
            const fresh = r.step === step;
            return (
              <path
                key={`${r.id}-${fresh ? step : "old"}`}
                d={d}
                pathLength={1}
                className={`globe-route ${fresh ? "fresh" : ""}`}
              />
            );
          })}
          {PLACES.filter((p) => p.step <= step).map((p) => {
            if (geoDistance(centre, p.at) > 1.42) return null;
            const xy = path.projection(p.at);
            if (!xy) return null;
            const fresh = p.step === step;
            const flip = xy[0] > SIZE * 0.68;
            return (
              <g key={p.name} transform={`translate(${xy[0]} ${xy[1]})`} className={fresh ? "fresh" : ""}>
                {fresh && <circle r={13} className="globe-halo" />}
                <circle r={fresh ? 6 : 4} className="globe-dot" />
                <text x={flip ? -12 : 12} y={4} textAnchor={flip ? "end" : "start"} className="globe-label">
                  {p.name}
                </text>
              </g>
            );
          })}
          <circle cx={SIZE / 2} cy={SIZE / 2} r={RADIUS} className="globe-rim" />
        </svg>
        <p className="small" style={{ textAlign: "center" }}>
          Drag the globe to turn it. Routes are simplified; each line stands for many groups over
          thousands of years.
        </p>
      </div>

      <div className="globe-text">
        <ol className="globe-steps" aria-label="Steps">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <button
                className={i === step ? "on" : i < step ? "done" : ""}
                aria-current={i === step ? "step" : undefined}
                aria-label={`Step ${i + 1}: ${s.title}`}
                onClick={() => go(i)}
              >
                {i + 1}
              </button>
            </li>
          ))}
        </ol>
        <div style={{ minHeight: 330 }} aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              className="flex flex-col gap-4"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <p className="eyebrow" style={{ color: "var(--blue-light)" }}>
                {current.when}
              </p>
              <h2 className="h2">{current.title}</h2>
              <p style={{ fontSize: 20, lineHeight: 1.55, color: "var(--night-text)", maxWidth: "52ch" }}>
                {current.body}
              </p>
              <p className="small" style={{ maxWidth: "62ch" }}>
                {current.source}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div className="flex gap-3">
          <button className="btn btn-ghost-light" onClick={() => go(step - 1)} disabled={step === 0}>
            Earlier
          </button>
          <button className="btn btn-light" onClick={() => go(step + 1)} disabled={step === last}>
            Later
          </button>
        </div>
      </div>
    </section>
  );
}
