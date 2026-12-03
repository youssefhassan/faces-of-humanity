"use client";
/* eslint-disable @next/next/no-img-element */

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import type { Face } from "@/lib/faceTypes";
import { saveProgress, useProgress } from "@/lib/progress";
import { FindPerson } from "./FindPerson";
import { NameDrill } from "./NameDrill";

type View = "plan" | "names" | "lineup";

/** Three portraits spread across a set, the same on every render. */
function preview(faces: Face[], offset: number): Face[] {
  const step = Math.floor(faces.length / 3);
  return [0, 1, 2].map((i) => faces[(offset + i * step) % faces.length]);
}

export function Training({ faces }: { faces: Face[] }) {
  const progress = useProgress();
  const [view, setView] = useState<View>("plan");
  const [choosing, setChoosing] = useState(false);

  const populations = useMemo(() => [...new Set(faces.map((f) => f.population))], [faces]);
  const focus = progress.focus && populations.includes(progress.focus) ? progress.focus : null;
  const focusFaces = useMemo(
    () => (focus ? faces.filter((f) => f.population === focus) : faces),
    [faces, focus]
  );

  // A fixed handful of portraits stands in for each set; no set is ever named.
  const tiles = useMemo(
    () =>
      populations.map((population) => {
        const of = (gender: Face["gender"]) =>
          faces.filter((f) => f.population === population && f.gender === gender).slice(0, 2);
        return { population, faces: [...of("female"), ...of("male")] };
      }),
    [faces, populations]
  );
  const focusTile = tiles.find((tile) => tile.population === focus);

  if (view === "names") return <NameDrill faces={focusFaces} onExit={() => setView("plan")} />;
  if (view === "lineup") return <FindPerson faces={focusFaces} onExit={() => setView("plan")} />;

  const names = progress.nameDrills ?? 0;
  const lineups = progress.lineupDrills ?? 0;
  const ready = names > 0 && lineups > 0;

  return (
    <div className="stage">
      <div className="stage-bar">
        <span>Chapter 4 · The training</span>
        <span>{names + lineups} drills done on this device</span>
      </div>
      <div className="stage-main" style={{ justifyContent: "flex-start", textAlign: "left", alignItems: "stretch" }}>
        <motion.div
          className="plan"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <header className="flex flex-col gap-4" style={{ maxWidth: 760 }}>
            <p className="eyebrow accent">Chapter 4</p>
            <h1 className="display">The training</h1>
            <p className="lede">
              Reading about the blur does not lift it. The method with the best record is plain
              practice at telling individuals apart, one named person at a time, in the kind of
              faces you find hardest. Two drills, about six minutes together.
            </p>
          </header>

          <section className="plan-focus">
            <div className="flex flex-col gap-2" style={{ flex: "1 1 320px" }}>
              <p className="eyebrow">Your training set</p>
              {focusTile ? (
                <p style={{ fontSize: 20, lineHeight: 1.45 }}>
                  {progress.baseline
                    ? "The set you scored lowest on in the test, leaving out the faces you grew up among. Both drills draw on it."
                    : "Both drills draw on this set."}
                </p>
              ) : (
                <p style={{ fontSize: 20, lineHeight: 1.45 }}>
                  You have not taken the test on this device, so the drills use every set. Take the
                  test to find the set you blur most, or choose one.
                </p>
              )}
              <div className="flex flex-wrap gap-x-6 gap-y-2 mono" style={{ fontSize: 14 }}>
                <button className="link" onClick={() => setChoosing(!choosing)}>
                  {choosing ? "Close" : "Choose a different set"}
                </button>
                {!progress.baseline && <Link href="/book/test">Take the test</Link>}
              </div>
            </div>
            {focusTile && (
              <div className="thumbs" style={{ flex: "0 1 300px" }}>
                {focusTile.faces.map((f) => (
                  <img key={f.id} src={f.url} alt="" className="portrait" />
                ))}
              </div>
            )}
          </section>

          {choosing && (
            <div className="home-grid on-paper">
              {tiles.map((tile, i) => (
                <button
                  key={tile.population}
                  className={`home-tile ${tile.population === focus ? "on" : ""}`}
                  aria-label={`Set ${i + 1}`}
                  aria-pressed={tile.population === focus}
                  onClick={() => {
                    saveProgress({ focus: tile.population });
                    setChoosing(false);
                  }}
                >
                  {tile.faces.map((f) => (
                    <img key={f.id} src={f.url} alt="" className="portrait" />
                  ))}
                </button>
              ))}
            </div>
          )}

          <div className="drill-cards">
            <DrillCard
              number="1"
              title="Learn their names"
              body="Meet six people and put the right name to each face. Naming forces you to find what is particular to one person."
              time="3 min"
              done={names}
              preview={preview(focusFaces, 1)}
              onStart={() => setView("names")}
            />
            <DrillCard
              number="2"
              title="Find the person"
              body="Study one face, then pick it out of a line-up of people who share its broad look. The line-up grows from four to nine."
              time="3 min"
              done={lineups}
              preview={preview(focusFaces, 5)}
              onStart={() => setView("lineup")}
            />
          </div>

          <section className="flex flex-col gap-4">
            <h2 className="eyebrow" style={{ color: "var(--ink)" }}>
              What the evidence says about training
            </h2>
            <div className="ledger" style={{ maxWidth: "none" }}>
              <div>
                <h3 style={{ color: "var(--blue)" }}>What worked</h3>
                <ul>
                  <li>
                    Learning a separate name for each face, with correction after every answer.
                    After about 45 minutes per group spread over three sessions, adults were better
                    at telling apart new faces from the group they had practised on.
                    <span className="src">McGugin, Tanaka, Lebrecht, Tarr &amp; Gauthier 2011 · 39 people</span>
                  </li>
                  <li>
                    Sorting the same faces by group, with no names, did not help. That is why
                    drill 1 is about names.
                    <span className="src">Tanaka &amp; Pierce 2009 · Lebrecht et al. 2009</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3>What to expect</h3>
                <ul>
                  <li>
                    The gains were in telling faces apart side by side. Gains in remembering faces
                    later were weaker and not always reliable.
                    <span className="src">McGugin et al. 2011 · Lebrecht et al. 2009</span>
                  </li>
                  <li>
                    These drills take six minutes. The studies took hours. Count one sitting as a
                    start.
                    <span className="src">Our judgement, not a finding</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3>A warning</h3>
                <ul>
                  <li>
                    After a half-day face-identification course that produced no measurable gain,
                    93% of trainees believed they had improved. Feeling sharper is not evidence.
                    The retest is.
                    <span className="src">Towler et al. 2019</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          <section className="plan-next">
            <div className="flex flex-col gap-2" style={{ flex: "1 1 360px" }}>
              <h2 className="h3">Then measure again</h2>
              <p style={{ color: "var(--ink-2)", maxWidth: "56ch" }}>
                {ready
                  ? "You have done both drills. Take the retest: the same three sets as your first test, with people you have not been tested on."
                  : "After both drills, the retest shows the same three sets as your first test, with people you have not been tested on."}
              </p>
            </div>
            <Link href="/book/retest" className={`btn ${ready ? "btn-primary" : "btn-ghost"}`}>
              Go to the retest
            </Link>
          </section>
        </motion.div>
      </div>
      <div className="stage-foot small">
        Machine-generated portraits. Your progress stays in this browser and is never uploaded.
      </div>
    </div>
  );
}

function DrillCard(props: {
  number: string;
  title: string;
  body: string;
  time: string;
  done: number;
  preview: Face[];
  onStart: () => void;
}) {
  return (
    <article className="drill-card">
      <div className="drill-strip" aria-hidden="true">
        {props.preview.map((f) => (
          <img key={f.id} src={f.url} alt="" className="portrait" />
        ))}
      </div>
      <div className="flex flex-col gap-3" style={{ padding: 24, flex: 1 }}>
        <p className="eyebrow accent">
          Drill {props.number} · {props.time}
          {props.done > 0 ? ` · done ${props.done}×` : ""}
        </p>
        <h2 className="h3">{props.title}</h2>
        <p style={{ color: "var(--ink-2)", flex: 1 }}>{props.body}</p>
        <button className={`btn ${props.done ? "btn-ghost" : "btn-primary"}`} onClick={props.onStart}>
          {props.done ? "Do it again" : "Start"}
        </button>
      </div>
    </article>
  );
}
