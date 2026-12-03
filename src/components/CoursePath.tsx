"use client";

import Link from "next/link";
import { total, useProgress } from "@/lib/progress";

export function CoursePath() {
  const p = useProgress();
  const drills = (p.nameDrills ?? 0) + (p.lineupDrills ?? 0);
  const steps = [
    {
      n: "1",
      title: "Test",
      href: "/book/test",
      body: "Twelve faces to remember, twenty-four to judge. You get one score for each of three sets of faces.",
      done: !!p.baseline,
      state: p.baseline ? `${total(p.baseline).right} of ${total(p.baseline).of}` : "3 min",
    },
    {
      n: "2",
      title: "Understand",
      href: "/book/illusion",
      body: "Why the gap is there: what your eyes specialised in before you could talk, and which parts of a face you learned to skip.",
      done: !!p.strip,
      state: p.strip ? "Read and played" : "10 min",
    },
    {
      n: "3",
      title: "Train",
      href: "/book/training",
      body: "Two drills on the set you blurred most. Learn people by name, then pick one person out of a line-up.",
      done: (p.nameDrills ?? 0) > 0 && (p.lineupDrills ?? 0) > 0,
      state: drills ? `${drills} drill${drills === 1 ? "" : "s"} done` : "6 min",
    },
    {
      n: "4",
      title: "Retest",
      href: "/book/retest",
      body: "The same test with new people, set beside your first score.",
      done: !!p.retest,
      state: p.retest ? `${total(p.retest).right} of ${total(p.retest).of}` : "3 min",
    },
  ];
  const next = steps.find((s) => !s.done);

  return (
    <ol className="path">
      {steps.map((s) => (
        <li key={s.n} className={s.done ? "done" : s === next ? "next" : ""}>
          <Link href={s.href}>
            <span className="path-top">
              <span className="path-n">{s.done ? "✓" : s.n}</span>
              <span className="mono path-state">{s.state}</span>
            </span>
            <span className="path-title">{s.title}</span>
            <span className="path-body">{s.body}</span>
            {s === next && <span className="mono path-go">{p.baseline ? "Continue here" : "Start here"}</span>}
          </Link>
        </li>
      ))}
    </ol>
  );
}
