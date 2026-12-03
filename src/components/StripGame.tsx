"use client";
 

import { useEffect, useMemo, useState } from "react";
import { saveProgress } from "@/lib/progress";
import { preload, usePreloaded } from "@/lib/preload";
import { FLIP_MS, FlipFace, LoadingNote, useFlipOpen } from "./FlipFace";
import { motion } from "framer-motion";
import Link from "next/link";
import { type Face, pools, sample, shuffle } from "@/lib/faceTypes";

type Phase = "intro" | "study" | "pick" | "feedback" | "done";
type Region = "eyes" | "lower";

interface Round {
  region: Region;
  target: Face;
  options: Face[];
}

const ROUNDS = 6;
const STUDY_MS = 5000;

function buildRounds(faces: Face[]): Round[] {
  const usable = pools(faces).filter((p) => p.length >= 4);
  return sample(usable, ROUNDS).map((pool, i) => {
    const four = sample(pool, 4);
    return {
      region: i % 2 === 0 ? "eyes" : "lower",
      target: four[0],
      options: shuffle(four),
    };
  });
}

export function StripGame({ faces }: { faces: Face[] }) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [rounds, setRounds] = useState<Round[]>([]);
  const [r, setR] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState({ eyes: 0, lower: 0 });

  const start = () => {
    const built = buildRounds(faces);
    preload(built.flatMap((b) => b.options.map((f) => f.url)));
    setRounds(built);
    setR(0);
    setScore({ eyes: 0, lower: 0 });
    setPicked(null);
    setPhase("study");
  };

  const round = rounds[r];
  const roundUrls = useMemo(() => (round ? round.options.map((f) => f.url) : []), [round]);
  const load = usePreloaded(roundUrls);
  const studyOpen = useFlipOpen(`study-${r}`, phase === "study" && load.ready);
  const gridOpen = useFlipOpen(`grid-${r}`, phase === "pick" || phase === "feedback");

  useEffect(() => {
    if (phase !== "study" || !studyOpen) return;
    const timer = window.setTimeout(() => setPhase("pick"), STUDY_MS + FLIP_MS);
    return () => window.clearTimeout(timer);
  }, [phase, r, studyOpen]);

  const pick = (face: Face) => {
    if (phase !== "pick" || !round) return;
    setPicked(face.id);
    if (face.id === round.target.id) {
      setScore((s) => ({ ...s, [round.region]: s[round.region] + 1 }));
    }
    setPhase("feedback");
  };

  const next = () => {
    setPicked(null);
    if (r + 1 >= rounds.length) {
      saveProgress({ strip: { ...score, of: ROUNDS / 2 } });
      setPhase("done");
    } else {
      setR(r + 1);
      setPhase("study");
    }
  };

  const perRegion = ROUNDS / 2;
  const wasRight = !!round && picked === round.target.id;
  const progress =
    phase === "intro" ? 0 : phase === "done" ? 100 : ((r + (phase === "study" ? 0 : 0.5)) / ROUNDS) * 100;
  const label =
    phase === "intro" ? "Six rounds" : phase === "done" ? "Result" : `Round ${r + 1} of ${ROUNDS}`;

  let reading = "You read both halves of the face about equally.";
  if (score.eyes > score.lower) {
    reading = "You got more from the eyes. The lower half of the face is where your reading thins.";
  } else if (score.lower > score.eyes) {
    reading = "You got more from the nose and mouth. The eyes are where your reading thins.";
  }

  return (
    <div className="stage">
      <div className="progress" aria-hidden="true">
        <span style={{ width: `${progress}%` }} />
      </div>
      <div className="stage-bar">
        <span>Chapter 3 · Where you look</span>
        <span aria-live="polite">{label}</span>
      </div>

      <div className="stage-main">
        {phase === "intro" && (
          <motion.div
            className="flex flex-col items-center gap-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="eyebrow accent">The strip game</p>
            <h1 className="display">One strip of a face</h1>
            <p className="lede" style={{ maxWidth: "54ch" }}>
              Study one person for five seconds. Then find them among four strips: sometimes only
              the eyes, sometimes only the nose and mouth. No hair, no outline.
            </p>
            <button className="btn btn-primary" onClick={start}>
              Start, six rounds
            </button>
          </motion.div>
        )}

        {phase === "study" && round && (
          <>
            <h1 className="prompt">Study this person. All of the face.</h1>
            <div style={{ width: "100%", maxWidth: 400 }}>
              <FlipFace key={round.target.id} src={round.target.url} alt="Person to remember" open={studyOpen} />
              <div className="countdown" style={{ marginTop: 10 }}>
                {studyOpen && <span key={r} style={{ animationDuration: `${STUDY_MS + FLIP_MS}ms` }} />}
              </div>
              {!load.ready && <LoadingNote {...load} />}
            </div>
            <button className="btn btn-ghost" onClick={() => setPhase("pick")}>
              I have them
            </button>
          </>
        )}

        {(phase === "pick" || phase === "feedback") && round && (
          <>
            <div className="flex flex-col items-center gap-2">
              <h1 className="prompt">
                {phase === "pick"
                  ? "Which one is the same person?"
                  : wasRight
                    ? "That is them."
                    : "Someone else."}
              </h1>
              <p className="small" style={{ fontSize: 14 }}>
                {round.region === "eyes"
                  ? "You can only see the eyes."
                  : "You can only see the nose and mouth."}
              </p>
            </div>
            <div className="flex flex-col gap-3" style={{ width: "100%", maxWidth: 560 }}>
              {round.options.map((face, i) => {
                const isTarget = face.id === round.target.id;
                const isPicked = face.id === picked;
                const state =
                  phase === "feedback" ? (isTarget ? "is-right" : isPicked ? "" : "is-dim") : "";
                return (
                  <motion.button
                    key={face.id}
                    className={`strip ${round.region} ${state}`}
                    aria-label={`Option ${i + 1}`}
                    disabled={phase === "feedback"}
                    onClick={() => pick(face)}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <FlipFace src={face.url} open={gridOpen} className="" />
                    {phase === "feedback" && isTarget && <span className="tag">The person</span>}
                    {phase === "feedback" && isPicked && !isTarget && (
                      <span className="tag wrong">Your pick</span>
                    )}
                  </motion.button>
                );
              })}
            </div>
            {phase === "feedback" && (
              <button className="btn btn-primary" onClick={next} autoFocus>
                {r + 1 >= rounds.length ? "See what you used" : "Next person"}
              </button>
            )}
          </>
        )}

        {phase === "done" && (
          <motion.div
            className="flex flex-col items-center gap-7"
            style={{ width: "100%" }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="eyebrow accent">What you could use</p>
            <div className="stat-cards">
              <div>
                <span className="n">
                  {score.eyes} <span>of {perRegion}</span>
                </span>
                <span className="small" style={{ fontSize: 14 }}>
                  from the eyes alone
                </span>
              </div>
              <div>
                <span className="n">
                  {score.lower} <span>of {perRegion}</span>
                </span>
                <span className="small" style={{ fontSize: 14 }}>
                  from the nose and mouth alone
                </span>
              </div>
            </div>
            <p className="lede" style={{ maxWidth: "56ch" }}>
              {reading} Three rounds each is far too few to say anything firm about you. The point
              is the feeling of having to read a part of the face you normally let slide.
            </p>
            <div className="actions">
              <Link href="/book/training" className="btn btn-dark">
                Next: the training
              </Link>
              <button className="btn btn-ghost" onClick={start}>
                Play again
              </button>
            </div>
          </motion.div>
        )}
      </div>

      <div className="stage-foot small">
        Machine-generated portraits. Six rounds is a demonstration, not a measurement.
      </div>
    </div>
  );
}
