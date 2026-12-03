"use client";
/* eslint-disable @next/next/no-img-element */

import { useCallback, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { type Face, sample, shuffle } from "@/lib/faceTypes";
import { usePreloaded } from "@/lib/preload";
import { FaceLoader } from "./FaceLoader";
import { FLIP_MS, FaceDeck, FlipFace, LoadingNote, useFlipOpen } from "./FlipFace";
import { type Attempt, saveProgress, total, useProgress, weakest } from "@/lib/progress";

type Phase = "intro" | "home" | "study" | "judge" | "done";

interface Trial {
  face: Face;
  set: number;
  seen: boolean;
}

interface Session {
  populations: string[];
  study: Face[];
  trials: Trial[];
  /** The studied faces of each set, used as that set's picture label. */
  thumbs: Face[][];
}

const STUDY_MS = 2200;
const PER_SET = 8;
const SETS = 3;

function buildSession(faces: Face[], populations: string[], exclude: Set<string>): Session {
  const study: Face[] = [];
  const trials: Trial[] = [];
  const thumbs: Face[][] = [];
  populations.forEach((population, set) => {
    const pick = (gender: Face["gender"]) => {
      const all = faces.filter((f) => f.population === population && f.gender === gender);
      const unused = all.filter((f) => !exclude.has(f.id));
      return sample(unused.length >= 4 ? unused : all, 4);
    };
    const women = pick("female");
    const men = pick("male");
    const seen = [women[0], women[1], men[0], men[1]];
    const fresh = [women[2], women[3], men[2], men[3]];
    study.push(...seen);
    thumbs.push(seen);
    seen.forEach((face) => trials.push({ face, set, seen: true }));
    fresh.forEach((face) => trials.push({ face, set, seen: false }));
  });
  return { populations, study: shuffle(study), trials: shuffle(trials), thumbs };
}

export function RecognitionTest({ faces, mode = "baseline" }: { faces: Face[]; mode?: "baseline" | "retest" }) {
  const progress = useProgress();
  const baseline = progress.baseline;
  const retest = mode === "retest";

  const [phase, setPhase] = useState<Phase>("intro");
  const [session, setSession] = useState<Session | null>(null);
  const [home, setHome] = useState<string | null>(null);
  const [k, setK] = useState(0);
  const [t, setT] = useState(0);
  const [right, setRight] = useState<number[]>([]);
  const [alarms, setAlarms] = useState<number[]>([]);
  const [result, setResult] = useState<Attempt | null>(null);

  // Every portrait of a session is loaded before it is needed. See lib/preload.
  const studyUrls = useMemo(() => (session ? session.study.map((f) => f.url) : []), [session]);
  const allUrls = useMemo(
    () => (session ? [...session.study.map((f) => f.url), ...session.trials.map((trial) => trial.face.url2)] : []),
    [session]
  );
  const trialUrls = useMemo(() => (session ? session.trials.map((trial) => trial.face.url2) : []), [session]);
  const studyLoad = usePreloaded(studyUrls);
  const allLoad = usePreloaded(allUrls);
  const allReady = allLoad.ready;
  const studyOpen = useFlipOpen("study", phase === "study" && studyLoad.ready);

  const allPopulations = useMemo(() => [...new Set(faces.map((f) => f.population))], [faces]);

  // One tile of four portraits per set, for the "where did you grow up" question.
  const [tiles, setTiles] = useState<{ population: string; faces: Face[] }[]>([]);
  const tileUrls = useMemo(() => tiles.flatMap((tile) => tile.faces.map((f) => f.url)), [tiles]);
  const tilesLoad = usePreloaded(tileUrls);
  const tilesOpen = useFlipOpen("tiles", phase === "home" && tilesLoad.ready);
  const askHome = () => {
    setTiles(
      shuffle(allPopulations).map((population) => ({
        population,
        faces: [
          ...sample(faces.filter((f) => f.population === population && f.gender === "female"), 2),
          ...sample(faces.filter((f) => f.population === population && f.gender === "male"), 2),
        ],
      }))
    );
    setPhase("home");
  };

  const begin = (populations: string[], homeSet: string | null, exclude: Set<string>) => {
    setSession(buildSession(faces, populations, exclude));
    setHome(homeSet);
    setK(0);
    setT(0);
    setRight(populations.map(() => 0));
    setAlarms(populations.map(() => 0));
    setResult(null);
    setPhase("study");
  };

  const chooseHome = (population: string | null) => {
    const shown = new Set(tiles.flatMap((tile) => tile.faces.map((f) => f.id)));
    const others = sample(
      allPopulations.filter((p) => p !== population),
      population ? SETS - 1 : SETS
    );
    begin(shuffle(population ? [population, ...others] : others), population, shown);
  };

  const startRetest = () => {
    if (!baseline) return;
    begin(
      shuffle(baseline.sets.map((s) => s.population)),
      baseline.home,
      new Set(baseline.faceIds)
    );
  };

  // Study phase: each face shows for a fixed time, then the next appears.
  useEffect(() => {
    if (phase !== "study" || !session || !studyOpen) return;
    const timer = window.setTimeout(() => {
      if (k + 1 >= session.study.length) setPhase("judge");
      else setK(k + 1);
    }, STUDY_MS + (k === 0 ? FLIP_MS : 0));
    return () => window.clearTimeout(timer);
  }, [phase, k, session, studyOpen]);

  const answer = useCallback(
    (saidSeen: boolean) => {
      if (phase !== "judge" || !session || !allReady) return;
      const trial = session.trials[t];
      const next = right.map((n, i) => (i === trial.set && saidSeen === trial.seen ? n + 1 : n));
      setRight(next);
      const nextAlarms = alarms.map((n, i) => (i === trial.set && saidSeen && !trial.seen ? n + 1 : n));
      setAlarms(nextAlarms);
      if (t + 1 < session.trials.length) {
        setT(t + 1);
        return;
      }
      const attempt: Attempt = {
        at: Date.now(),
        home,
        faceIds: session.trials.map((trial) => trial.face.id),
        sets: session.populations.map((population, i) => ({
          population,
          right: next[i],
          falseAlarms: nextAlarms[i],
          of: PER_SET,
          thumbs: session.thumbs[i].map((f) => f.url),
        })),
      };
      if (retest) saveProgress({ retest: attempt });
      else saveProgress({ baseline: attempt, retest: undefined, focus: weakest(attempt).population });
      setResult(attempt);
      setPhase("done");
    },
    [phase, session, t, right, alarms, home, retest, allReady]
  );

  useEffect(() => {
    if (phase !== "judge") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") answer(true);
      if (e.key === "ArrowLeft") answer(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, answer]);

  const studyCount = session?.study.length ?? SETS * 4;
  const trialCount = session?.trials.length ?? SETS * PER_SET;
  const bar =
    phase === "study"
      ? (k / studyCount) * 40
      : phase === "judge"
        ? 40 + (t / trialCount) * 60
        : phase === "done"
          ? 100
          : 0;
  const label =
    phase === "study"
      ? `Study ${k + 1} of ${studyCount}`
      : phase === "judge"
        ? `Face ${t + 1} of ${trialCount}`
        : phase === "home"
          ? "One question first"
          : phase === "done"
            ? "Result"
            : "About three minutes";

  return (
    <div className="stage dark">
      <div className="progress" aria-hidden="true">
        <span style={{ width: `${bar}%` }} />
      </div>
      <div className="stage-bar">
        <span>{retest ? "Chapter 5 · The retest" : "Chapter 1 · The test"}</span>
        <span aria-live="polite">{label}</span>
      </div>

      <div className="stage-main">
        {phase === "intro" && !retest && (
          <motion.div
            className="flex flex-col items-center gap-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="eyebrow">Before any explanation, a test</p>
            <h1 className="display" style={{ maxWidth: "16ch" }}>
              How well do you remember a face?
            </h1>
            <p className="lede" style={{ maxWidth: "50ch" }}>
              You will see twelve people for about two seconds each. Just look at them. Then
              twenty-four faces, one at a time: have you seen this person or not?
            </p>
            <button className="btn btn-light" onClick={askHome}>
              Begin
            </button>
            {baseline && (
              <p className="small" style={{ maxWidth: "60ch" }}>
                You already have a first score on this device ({total(baseline).right} of{" "}
                {total(baseline).of}). Starting again replaces it.{" "}
                <Link href="/book/retest">Take the retest instead</Link>
              </p>
            )}
          </motion.div>
        )}

        {phase === "intro" && retest && (
          <motion.div
            className="flex flex-col items-center gap-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="eyebrow">Same test, new faces</p>
            <h1 className="display" style={{ maxWidth: "16ch" }}>
              Now look again.
            </h1>
            {baseline ? (
              <>
                <p className="lede" style={{ maxWidth: "52ch" }}>
                  The same three sets as your first test, with people you have not been tested on.
                  One of the three is the set you trained on. The other two show what taking a
                  test twice does by itself.
                </p>
                <button className="btn btn-light" onClick={startRetest}>
                  Show me the first face
                </button>
                <p className="small">
                  First score: {total(baseline).right} of {total(baseline).of}
                </p>
              </>
            ) : (
              <>
                <p className="lede" style={{ maxWidth: "52ch" }}>
                  There is no first score on this device to compare with yet. Take the test first,
                  then come back here after the training.
                </p>
                <Link href="/book/test" className="btn btn-light">
                  Take the first test
                </Link>
              </>
            )}
          </motion.div>
        )}

        {phase === "home" && (
          <motion.div
            className="flex flex-col items-center gap-6"
            style={{ width: "100%" }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="prompt" style={{ maxWidth: "24ch" }}>
              Which group looks most like the faces you grew up among?
            </h1>
            <p className="lede" style={{ maxWidth: "52ch" }}>
              Home, school, the street, the screen. Nothing here is labelled, on purpose. Go with
              the faces.
            </p>
            <div className="home-grid">
              {tiles.map((tile, i) => (
                <button
                  key={tile.population}
                  className="home-tile"
                  aria-label={`Group ${i + 1}`}
                  onClick={() => chooseHome(tile.population)}
                >
                  {tile.faces.map((f) => (
                    <FlipFace key={f.id} src={f.url} open={tilesOpen} />
                  ))}
                </button>
              ))}
            </div>
            {!tilesLoad.ready && <LoadingNote {...tilesLoad} />}
            <button className="btn btn-ghost-light" onClick={() => chooseHome(null)}>
              None of these, or a real mix
            </button>
          </motion.div>
        )}

        {phase === "judge" && session && !allLoad.ready && <FaceLoader {...allLoad} />}

        {phase === "study" && session && (
          <>
            <h1 className="prompt">Remember this person.</h1>
            <div style={{ width: "100%", maxWidth: 400 }}>
              <FlipFace open={studyOpen}>
                <FaceDeck urls={studyUrls} current={session.study[k].url} alt="Face to remember" />
              </FlipFace>
              <div className="countdown" style={{ marginTop: 10 }}>
                {studyOpen && (
                  <span
                    key={k}
                    style={{ animationDuration: `${STUDY_MS + (k === 0 ? FLIP_MS : 0)}ms` }}
                  />
                )}
              </div>
            </div>
            {studyOpen ? (
              <p className="small">The next face appears on its own.</p>
            ) : (
              <LoadingNote {...studyLoad} />
            )}
          </>
        )}

        {phase === "judge" && session && allLoad.ready && (
          <>
            <h1 className="prompt">Have you seen this person?</h1>
            <div style={{ width: "100%", maxWidth: 400 }}>
              <FaceDeck urls={trialUrls} current={session.trials[t].face.url2} alt="Face to judge" />
            </div>
            <div className="actions">
              <button className="btn btn-ghost-light" onClick={() => answer(false)}>
                New face <span className="kbd">←</span>
              </button>
              <button className="btn btn-light" onClick={() => answer(true)}>
                Seen before <span className="kbd">→</span>
              </button>
            </div>
            <p className="small">These are different photos from the ones you studied. Match the person, not the picture.</p>
          </>
        )}

        {phase === "done" && result && !retest && <FirstResult attempt={result} onAgain={askHome} />}
        {phase === "done" && result && retest && baseline && (
          <SecondResult before={baseline} after={result} onAgain={startRetest} />
        )}
      </div>

      <div className="stage-foot small">
        Machine-generated portraits. Your answers stay in this browser and are never uploaded.
      </div>
    </div>
  );
}

function Thumbs({ urls }: { urls: string[] }) {
  return (
    <div className="thumbs">
      {urls.map((url) => (
        <img key={url} src={url} alt="" className="portrait" />
      ))}
    </div>
  );
}

function FirstResult({ attempt, onAgain }: { attempt: Attempt; onAgain: () => void }) {
  const sum = total(attempt);
  const scores = attempt.sets.map((s) => s.right);
  const best = Math.max(...scores);
  const worst = Math.min(...scores);
  const homeSet = attempt.sets.find((s) => s.population === attempt.home);
  const focus = weakest(attempt);

  let headline = "No gap this time.";
  let verdict = "Your three scores came out level.";
  if (best !== worst) {
    if (homeSet && homeSet.right === best) {
      headline = "You were sharpest on the faces you grew up with.";
      verdict = "That is the usual result.";
    } else if (homeSet) {
      headline = "Your sharpest set was not the one you grew up with.";
      verdict = "Later exposure counts too: friends, work, films, a move abroad.";
    } else {
      headline = "Your accuracy was not the same for every set.";
      verdict = "A mixed upbringing tends to flatten the gap, though rarely to nothing.";
    }
  }

  return (
    <motion.div
      className="flex flex-col items-center gap-7"
      style={{ width: "100%" }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <p className="eyebrow">
        Your first score · {sum.right} of {sum.of} right
      </p>
      <h1 className="display" style={{ maxWidth: "20ch", fontSize: "clamp(36px, 4.8vw, 68px)" }}>
        {headline}
      </h1>
      <div className="result-rows">
        {attempt.sets.map((s, i) => {
          const isHome = s.population === attempt.home;
          const isFocus = s.population === focus.population && best !== worst;
          return (
            <div className="result-row" key={s.population}>
              <div>
                <Thumbs urls={s.thumbs} />
                {(isHome || isFocus) && (
                  <p className="small" style={{ color: "var(--blue-light)", marginTop: 6 }}>
                    {isHome ? "Most like where you grew up" : "Your training set"}
                  </p>
                )}
                <p className="small" style={{ marginTop: 4 }}>
                  {s.falseAlarms ?? 0} of {s.of / 2} strangers mistaken for someone you had seen
                </p>
              </div>
              <div className="bar">
                <motion.span
                  className={isHome ? "mine" : undefined}
                  initial={{ width: 0 }}
                  animate={{ width: `${(s.right / s.of) * 100}%` }}
                  transition={{ duration: 0.8, delay: 0.3 + i * 0.25, ease: "easeOut" }}
                />
              </div>
              <span className="mono" style={{ fontSize: 15, textAlign: "right" }}>
                {s.right} of {s.of}
              </span>
            </div>
          );
        })}
      </div>
      <p className="lede" style={{ maxWidth: "58ch" }}>
        {verdict} Eight faces a set is a taste, not a diagnosis: guessing alone scores about four,
        and a difference of one or two can be luck. Mistaking a stranger for someone you have seen
        is the classic sign of the blur. The score says something about what your eyes were trained
        on and nothing about the people in the pictures.
      </p>
      <div className="actions">
        <Link href="/book/illusion" className="btn btn-light">
          Why this happens
        </Link>
        <Link href="/book/training" className="btn btn-ghost-light">
          Skip to the training
        </Link>
        <button className="btn btn-ghost-light" onClick={onAgain}>
          Start over
        </button>
      </div>
    </motion.div>
  );
}

function SecondResult({ before, after, onAgain }: { before: Attempt; after: Attempt; onAgain: () => void }) {
  const trained = useProgress().focus;
  const was = total(before);
  const now = total(after);
  const change = now.right - was.right;
  const headline =
    change >= 3
      ? "Your eyes moved."
      : change > 0
        ? "A little sharper."
        : change === 0
          ? "Level with your first score."
          : "Lower than your first score.";
  const verdict =
    change >= 3
      ? "That is more than the wobble you would expect from luck alone."
      : change > 0
        ? "A gain this small is within the range of luck, so treat it as a hint."
        : "That happens: one sitting of practice is a start, and a short test is noisy.";

  return (
    <motion.div
      className="flex flex-col items-center gap-7"
      style={{ width: "100%" }}
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <p className="eyebrow">
        First {was.right} of {was.of} · now {now.right} of {now.of}
      </p>
      <h1 className="display" style={{ maxWidth: "20ch", fontSize: "clamp(36px, 4.8vw, 68px)" }}>
        {headline}
      </h1>
      <div className="result-rows">
        {before.sets.map((b, i) => {
          const a = after.sets.find((s) => s.population === b.population) ?? b;
          const isHome = b.population === before.home;
          return (
            <div className="result-row" key={b.population}>
              <div>
                <Thumbs urls={b.thumbs} />
                {(isHome || b.population === trained) && (
                  <p className="small" style={{ color: "var(--blue-light)", marginTop: 6 }}>
                    {isHome ? "Most like where you grew up" : "The set you trained on"}
                  </p>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <div className="bar thin">
                  <span style={{ width: `${(b.right / b.of) * 100}%`, opacity: 0.45 }} />
                </div>
                <div className="bar">
                  <motion.span
                    className="mine"
                    initial={{ width: 0 }}
                    animate={{ width: `${(a.right / a.of) * 100}%` }}
                    transition={{ duration: 0.8, delay: 0.3 + i * 0.25, ease: "easeOut" }}
                  />
                </div>
              </div>
              <span className="mono" style={{ fontSize: 15, textAlign: "right" }}>
                {b.right} → {a.right}
              </span>
            </div>
          );
        })}
      </div>
      <p className="small">Thin bar: first test. Thick bar: now.</p>
      <p className="lede" style={{ maxWidth: "58ch" }}>
        {verdict} Compare the set you trained on with the two you did not: everyone gets a little
        better at a test the second time, so only the extra counts. In the studies this book draws
        on, measurable gains took hours of practice spread over days, and people who took short
        courses mostly felt improved without being so. Come back tomorrow and train again.
      </p>
      <div className="actions">
        <Link href="/book/training" className="btn btn-light">
          Train again
        </Link>
        <Link href="/book/journey" className="btn btn-ghost-light">
          Next: the journey
        </Link>
        <button className="btn btn-ghost-light" onClick={onAgain}>
          Retest with new faces
        </button>
      </div>
    </motion.div>
  );
}
