import type { Metadata } from "next";
import { ChapterNav } from "@/components/ChapterNav";
import { SiteHeader } from "@/components/SiteHeader";
import { editUrl, GITHUB_URL } from "@/lib/chapters";

export const metadata: Metadata = { title: "Your chapter | Faces of Humanity" };

const NEEDS = [
  {
    title: "Sources",
    body: "Many sources were checked from their abstracts only. If you can read the full paper, confirm the claim or correct it. The research notes in the repository say how each one was checked.",
  },
  {
    title: "Review",
    body: "If you study face perception, human migration or the history of race science, read a chapter and tell us what is wrong.",
  },
  {
    title: "Real portraits",
    body: "Help us replace machine-generated faces with photographs of people who have agreed to take part.",
  },
  {
    title: "Translation",
    body: "Each chapter is one file. Arabic, Spanish, French and Mandarin are the first we would like.",
  },
  {
    title: "Accessibility",
    body: "The games lean on sight by nature, but the reading should work for everyone. Test it with a screen reader and report what breaks.",
  },
  {
    title: "A new chapter",
    body: "Voices, names, accents, the same effect in children. If it fits the idea, propose it.",
  },
];

export default function ContributePage() {
  return (
    <>
      <SiteHeader editHref={editUrl("contribute")} />
      <article className="article">
        <header className="flex flex-col gap-5" style={{ maxWidth: 900 }}>
          <p className="eyebrow accent">Chapter X</p>
          <h1 className="display" style={{ fontStyle: "italic" }}>
            Your chapter
          </h1>
          <p className="lede" style={{ maxWidth: "52ch" }}>
            This book is open source. Every page has a &ldquo;Suggest an edit&rdquo; link that opens
            the file it is written in. You do not need permission to improve it.
          </p>
          <div className="actions" style={{ justifyContent: "flex-start" }}>
            <a href={GITHUB_URL} className="btn btn-primary">
              Open the repository
            </a>
            <a href={`${GITHUB_URL}/issues`} className="btn btn-ghost">
              Report a problem
            </a>
          </div>
        </header>

        <section className="flex flex-col gap-2">
          <h2 className="h2">What the book needs</h2>
          <div style={{ borderTop: "1px solid var(--ink)", marginTop: 16 }}>
            {NEEDS.map((n, i) => (
              <div key={n.title} className="toc-row" style={{ cursor: "default" }}>
                <span className="num">{i + 1}</span>
                <span className="body">
                  <span className="title">{n.title}</span>
                  <span className="desc">{n.body}</span>
                </span>
              </div>
            ))}
          </div>
        </section>

        <div className="prose">
          <h2>How to send a change</h2>
          <p>
            Fork the repository, make your change on a branch, and open a pull request that says
            what you changed and why. For a claim, include the source. Small fixes are as welcome as
            new chapters.
          </p>
          <p>
            One rule applies to every contribution: the viewer is the subject. Nothing in this book
            describes or compares groups of people.
          </p>
        </div>

        <div style={{ maxWidth: 900 }}>
          <ChapterNav slug="contribute" />
        </div>
      </article>
    </>
  );
}
