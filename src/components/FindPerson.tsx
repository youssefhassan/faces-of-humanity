"use client";
 

import { useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import { type Face, pools, sample, shuffle } from "@/lib/faceTypes";
import { preload, usePreloaded } from "@/lib/preload";
import { FLIP_MS, FlipFace, LoadingNote, useFlipOpen } from "./FlipFace";
import { readProgress, saveProgress } from "@/lib/progress";

type Phase = "intro" | "study" | "pick" | "feedback" | "done";

interface Round {
  target: Face;
  lineup: Face[];
}

/** The line-up grows as the drill goes on. */
const SIZES = [4, 4, 6, 6, 9, 9];
const STUDY_MS = 3500;
const FEEDBACK_MS = 1400;
const STORAGE_KEY = "foh:drills";

function buildRounds(faces: Face[]): Round[] {
  const all = pools(faces);
  return SIZES.map((size) => {
    const pool = sample(
      all.filter((p) => p.length >= size),
      1
    )[0];
    const people = sample(pool, size);
    return { target: people[0], lineup: shuffle(people) };
  });
}

function readDrills(): number {
  try {
    return Number(window.localStorage.getItem(STORAGE_KEY) ?? 0) || 0;
  } catch {
    return 0;
  }
}

export function FindPerson({ faces, onExit }: { faces: Face[]; onExit: () => void }) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [rounds, setRounds] = useState<Round[]>([]);
  const [r, setR] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [found, setFound] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [times, setTimes] = useState<number[]>([]);
  const [drills, setDrills] = useState(0);
  const shownAt = useRef(0);

  useEffect(() => {
    // Read after mount: the count lives in this browser only.
    const id = window.requestAnimationFrame(() => setDrills(readDrills()));
    return () => window.cancelAnimationFrame(id);
  }, []);

  const start = () => {
    const built = buildRounds(faces);
    // Start fetching every line-up now; each round still waits for its own.
    preload(built.flatMap((b) => [b.target.url, ...b.lineup.map((f) => f.url2)]));
    setRounds(built);
    setR(0);
    setFound(0);
    setStreak(0);
    setBestStreak(0);
    setTimes([]);
    setPicked(null);
    setPhase("study");
  };

  const round = rounds[r];
  const roundUrls = useMemo(() => (round ? [round.target.url, ...round.lineup.map((f) => f.url2)] : []), [round]);
  const load = usePreloaded(roundUrls);
  const studyOpen = useFlipOpen(`study-${r}`, phase === "study" && load.ready);
  const gridOpen = useFlipOpen(`grid-${r}`, phase === "pick" || phase === "feedback");

  useEffect(() => {
    if (phase === "study") {
      if (!studyOpen) return;
      const timer = window.setTimeout(() => setPhase("pick"), STUDY_MS + FLIP_MS);
      return () => window.clearTimeout(timer);
    }
    if (phase === "pick") {
      shownAt.current = performance.now();
    }
    if (phase === "feedback") {
      const timer = window.setTimeout(() => {
        setPicked(null);
        if (r + 1 >= rounds.length) {
          const count = readDrills() + 1;
          try {
            window.localStorage.setItem(STORAGE_KEY, String(count));
          } catch {
            // Private mode: the count simply is not remembered.
          }
          setDrills(count);
          saveProgress({ lineupDrills: (readProgress().lineupDrills ?? 0) + 1 });
          setPhase("done");
        } else {
          setR(r + 1);
          setPhase("study");
        }
      }, FEEDBACK_MS);
      return () => window.clearTimeout(timer);
    }
  }, [phase, r, rounds.length, studyOpen]);

  const pick = (face: Face) => {
    if (phase !== "pick" || !round) return;
    setTimes((t) => [...t, (performance.now() - shownAt.current) / 1000]);
    setPicked(face.id);
    if (face.id === round.target.id) {
      setFound((n) => n + 1);
      const s = streak + 1;
      setStreak(s);
      setBestStreak((b) => Math.max(b, s));
    } else {
      setStreak(0);
    }
    setPhase("feedback");
  };

  const wasRight = !!round && picked === round.target.id;
  const columns = round ? (round.lineup.length === 4 ? 2 : 3) : 2;
  const average = times.length ? times.reduce((a, b) => a + b, 0) / times.length : 0;
  const progress =
    phase === "intro" ? 0 : phase === "done" ? 100 : ((r + (phase === "study" ? 0 : 0.5)) / SIZES.length) * 100;
  const label =
    phase === "intro"
      ? "Two minutes"
      : phase === "done"
        ? "Result"
        : `Person ${r + 1} of ${SIZES.length}`;

  return (
    <div className="stage">
      <div className="progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>
      <div className="stage-bar">
        <span>Chapter 4 · Drill 2 · Line-up</span>
        <span aria-live="polite">
          {label}
          {phase !== "intro" && phase !== "done" ? ` · streak ${streak}` : ""}
        </span>
      </div>

      <div className="stage-main">
        {phase === "intro" && (
          <motion.div
            className="flex flex-col items-center gap-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="eyebrow accent">Drill 2</p>
            <h1 className="display">Find the person</h1>
            <p className="lede" style={{ maxWidth: "54ch" }}>
              Study one person, then pick them out of a line-up of people who share their broad
              look. The line-up grows from four to nine, and you are told straight away whether you
              were right.
            </p>
            <div className="actions">
              <button className="btn btn-primary" onClick={start}>
                Start the drill
              </button>
              <button className="btn btn-ghost" onClick={onExit}>
                Back to the plan
              </button>
            </div>
            {drills > 0 && <p className="small">Drills you have finished on this device: {drills}</p>}
          </motion.div>
        )}

        {phase === "study" && round && (
          <>
            <h1 className="prompt">Find what makes them them.</h1>
            <div style={{ width: "100%", maxWidth: 380 }}>
              <FlipFace key={round.target.id} src={round.target.url} alt="Person to find" open={studyOpen} />
              <div className="countdown" style={{ marginTop: 10 }}>
                {studyOpen && <span key={r} style={{ animationDuration: `${STUDY_MS + FLIP_MS}ms` }} />}
              </div>
              {!load.ready && <LoadingNote {...load} />}
            </div>
            <p className="small">
              A line-up of {round.lineup.length} follows. Pick one detail: a brow, the gap under the
              nose, the corner of the mouth.
            </p>
          </>
        )}

        {(phase === "pick" || phase === "feedback") && round && (
          <>
            <h1 className="prompt" aria-live="polite">
              {phase === "pick" ? "Which one are they?" : wasRight ? "That is them." : "Someone else."}
            </h1>
            <div
              className="lineup"
              style={{
                gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                maxWidth: columns === 2 ? 480 : 560,
              }}
            >
              {round.lineup.map((face, i) => {
                const isTarget = face.id === round.target.id;
                const isPicked = face.id === picked;
                const state =
                  phase === "feedback" ? (isTarget ? "is-right" : isPicked ? "" : "is-dim") : "";
                return (
                  <motion.button
                    key={face.id}
                    className={state}
                    aria-label={`Person ${i + 1}`}
                    disabled={phase === "feedback"}
                    onClick={() => pick(face)}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <FlipFace src={face.url2} open={gridOpen} className="portrait" />
                    {phase === "feedback" && isTarget && <span className="tag">The person</span>}
                    {phase === "feedback" && isPicked && !isTarget && (
                      <span className="tag wrong">Your pick</span>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </>
        )}

        {phase === "done" && (
          <motion.div
            className="flex flex-col items-center gap-7"
            style={{ width: "100%" }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="eyebrow accent">Drill 2 done</p>
            <div className="stat-cards">
              <div>
                <span className="n">
                  {found} <span>of {SIZES.length}</span>
                </span>
                <span className="small" style={{ fontSize: 14 }}>
                  people found
                </span>
              </div>
              <div>
                <span className="n">{bestStreak}</span>
                <span className="small" style={{ fontSize: 14 }}>
                  best streak
                </span>
              </div>
              <div>
                <span className="n">
                  {average.toFixed(1)} <span>s</span>
                </span>
                <span className="small" style={{ fontSize: 14 }}>
                  average time to choose
                </span>
              </div>
            </div>
            <p className="lede" style={{ maxWidth: "52ch" }}>
              Each person you found is one you looked at as an individual, among people who
              share their broad look. That is the skill the first test was missing.
            </p>
            <div className="actions">
              <button className="btn btn-primary" onClick={onExit}>
                Back to the plan
              </button>
              <button className="btn btn-ghost" onClick={start}>
                Another line-up drill
              </button>
            </div>
          </motion.div>
        )}
      </div>

      <div className="stage-foot small">
        Machine-generated portraits. The line-up shows a different photo of each person, so you
        match the person, not the picture.
      </div>
    </div>
  );
}
