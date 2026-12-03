"use client";
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { type Face, pools, sample, shuffle } from "@/lib/faceTypes";
import { usePreloaded } from "@/lib/preload";
import { FaceDeck, FlipFace, LoadingNote, useFlipOpen } from "./FlipFace";
import { readProgress, saveProgress } from "@/lib/progress";

type Phase = "intro" | "meet" | "quiz" | "feedback" | "done";

interface Person {
  face: Face;
  name: string;
}

// Nobody in these portraits exists, so the names are invented too and belong to no language.
const NAMES = ["Mako", "Teli", "Ruon", "Sabi", "Ineh", "Dova", "Kesu", "Lumi", "Oret", "Yani"];
const FIRST = 4;
const ADDED = 2;
const REPEATS = 2;
const FEEDBACK_MS = 1300;

function queue(people: Person[]): Person[] {
  // Each person comes up REPEATS times, never twice in a row where that can be avoided.
  let order: Person[] = [];
  for (let attempt = 0; attempt < 20; attempt++) {
    order = shuffle(Array.from({ length: REPEATS }, () => people).flat());
    if (order.every((p, i) => i === 0 || p !== order[i - 1])) break;
  }
  return order;
}

export function NameDrill({ faces, onExit }: { faces: Face[]; onExit: () => void }) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [people, setPeople] = useState<Person[]>([]);
  const [known, setKnown] = useState(0);
  const [meeting, setMeeting] = useState(0);
  const [trials, setTrials] = useState<Person[]>([]);
  const [t, setT] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [right, setRight] = useState(0);
  const [asked, setAsked] = useState(0);

  const start = () => {
    const pool = sample(
      pools(faces).filter((p) => p.length >= FIRST + ADDED),
      1
    )[0];
    const names = shuffle(NAMES);
    setPeople(sample(pool, FIRST + ADDED).map((face, i) => ({ face, name: names[i] })));
    setKnown(FIRST);
    setMeeting(0);
    setRight(0);
    setAsked(0);
    setPicked(null);
    setPhase("meet");
  };

  const nextMeeting = () => {
    if (meeting + 1 < known) {
      setMeeting(meeting + 1);
      return;
    }
    setTrials(queue(people.slice(0, known)));
    setT(0);
    setPhase("quiz");
  };

  const answer = (name: string) => {
    if (phase !== "quiz") return;
    setPicked(name);
    setAsked((n) => n + 1);
    if (name === trials[t].name) setRight((n) => n + 1);
    setPhase("feedback");
  };

  useEffect(() => {
    if (phase !== "feedback") return;
    const timer = window.setTimeout(() => {
      setPicked(null);
      if (t + 1 < trials.length) {
        setT(t + 1);
        setPhase("quiz");
      } else if (known < people.length) {
        setMeeting(known);
        setKnown(people.length);
        setPhase("meet");
      } else {
        saveProgress({ nameDrills: (readProgress().nameDrills ?? 0) + 1 });
        setPhase("done");
      }
    }, FEEDBACK_MS);
    return () => window.clearTimeout(timer);
  }, [phase, t, trials.length, known, people.length]);

  const totalTrials = (FIRST + FIRST + ADDED) * REPEATS;
  const bar = phase === "intro" ? 0 : phase === "done" ? 100 : (asked / totalTrials) * 100;
  const peopleUrls = useMemo(() => people.map((p) => p.face.url), [people]);
  const quizUrls = useMemo(() => people.map((p) => p.face.url2), [people]);
  const bothUrls = useMemo(() => [...peopleUrls, ...quizUrls], [peopleUrls, quizUrls]);
  const load = usePreloaded(bothUrls);
  const meetOpen = useFlipOpen(`meet-${known}`, phase === "meet" && load.ready);

  const current = trials[t];
  const wasRight = !!current && picked === current.name;

  return (
    <div className="stage">
      <div className="progress" aria-hidden="true">
        <span style={{ width: `${bar}%` }} />
      </div>
      <div className="stage-bar">
        <span>Chapter 4 · Drill 1 · Names</span>
        <span aria-live="polite">
          {phase === "meet"
            ? `Meet ${meeting + 1} of ${known}`
            : phase === "quiz" || phase === "feedback"
              ? `${right} right of ${asked}`
              : phase === "done"
                ? "Result"
                : "About three minutes"}
        </span>
      </div>

      <div className="stage-main">
        {phase === "intro" && (
          <motion.div
            className="flex flex-col items-center gap-6"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <p className="eyebrow accent">Drill 1</p>
            <h1 className="display">Learn their names</h1>
            <p className="lede" style={{ maxWidth: "54ch" }}>
              A face you can name is a person. A face you can only sort stays a type. You will meet
              four people, then put the right name to each face. Two more join halfway.
            </p>
            <div className="actions">
              <button className="btn btn-primary" onClick={start}>
                Meet the first person
              </button>
              <button className="btn btn-ghost" onClick={onExit}>
                Back to the plan
              </button>
            </div>
            <p className="small">The names are invented, like the portraits.</p>
          </motion.div>
        )}

        {phase === "meet" && people[meeting] && (
          <>
            <p className="eyebrow accent">This is</p>
            <h1 className="display">{people[meeting].name}</h1>
            <div style={{ width: "100%", maxWidth: 340 }}>
              <FlipFace open={meetOpen}>
                <FaceDeck
                  urls={peopleUrls}
                  current={people[meeting].face.url}
                  alt={`Portrait of ${people[meeting].name}`}
                />
              </FlipFace>
            </div>
            {!load.ready && <LoadingNote {...load} />}
            <p className="small" style={{ maxWidth: "52ch" }}>
              Find one thing that belongs only to {people[meeting].name}: the brows, the bridge and
              width of the nose, the line of the lips, the jaw.
            </p>
            <button className="btn btn-primary" onClick={nextMeeting}>
              {meeting + 1 < known ? "Next person" : "Test me"}
            </button>
          </>
        )}

        {(phase === "quiz" || phase === "feedback") && current && (
          <>
            <h1 className="prompt" aria-live="polite">
              {phase === "quiz" ? "Who is this?" : wasRight ? `Yes, ${current.name}.` : `This is ${current.name}.`}
            </h1>
            <div style={{ width: "100%", maxWidth: 340 }}>
              <FaceDeck urls={quizUrls} current={current.face.url2} alt="Person to name" />
            </div>
            <div className="name-grid">
              {people.slice(0, known).map((p) => {
                const state =
                  phase === "feedback"
                    ? p.name === current.name
                      ? "is-right"
                      : p.name === picked
                        ? "is-wrong"
                        : "is-dim"
                    : "";
                return (
                  <button
                    key={p.name}
                    className={`btn btn-ghost ${state}`}
                    disabled={phase === "feedback"}
                    onClick={() => answer(p.name)}
                  >
                    {p.name}
                  </button>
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
            <p className="eyebrow accent">Drill 1 done</p>
            <div className="big-score">
              {right} <span>of {totalTrials}</span>
            </div>
            <div className="name-row">
              {people.map((p) => (
                <figure key={p.name}>
                  <img src={p.face.url} alt="" className="portrait" />
                  <figcaption className="mono">{p.name}</figcaption>
                </figure>
              ))}
            </div>
            <p className="lede" style={{ maxWidth: "52ch" }}>
              Six people who were strangers a few minutes ago now have names. Putting a name to a
              face forces you to find what is particular to it, and that is the habit this drill
              builds.
            </p>
            <div className="actions">
              <button className="btn btn-primary" onClick={onExit}>
                Back to the plan
              </button>
              <button className="btn btn-ghost" onClick={start}>
                Six new people
              </button>
            </div>
          </motion.div>
        )}
      </div>

      <div className="stage-foot small">
        Machine-generated portraits. The quiz shows a different photo of each person, so you match
        the person, not the picture.
      </div>
    </div>
  );
}
