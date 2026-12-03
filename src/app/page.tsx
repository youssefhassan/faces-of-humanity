/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { BlurDemo } from "@/components/BlurDemo";
import { CoursePath } from "@/components/CoursePath";
import { SiteHeader } from "@/components/SiteHeader";
import { chapters, GITHUB_URL } from "@/lib/chapters";
import { getFaces } from "@/lib/faces";
import { pools } from "@/lib/faceTypes";

export default function Home() {
  const faces = getFaces();
  // An even spread across the whole collection, the same on every load.
  const stride = Math.floor(faces.length / 36);
  const wall = Array.from({ length: 36 }, (_, i) => faces[(i * stride + (i % 7) * 3) % faces.length]);
  // Nine people from one set and gender: the "group" the slider resolves into individuals.
  const demo = pools(faces)[5].slice(3, 12);

  return (
    <div>
      <SiteHeader />

      <section className="wrap hero">
        <div className="hero-text">
          <p className="eyebrow">An open-source interactive book</p>
          <h1 className="display-xl" style={{ maxWidth: "13ch", fontSize: "clamp(44px, 6.2vw, 96px)" }}>
            They don&rsquo;t all look the same.{" "}
            <span style={{ fontStyle: "italic", color: "var(--blue)" }}>You learned where to look.</span>
          </h1>
          <p className="lede" style={{ maxWidth: "46ch" }}>
            Faces from groups you rarely see blur together. The blur is in the viewer, not the
            faces, and practice lifts it. Measure yours, learn why it is there, train, and measure
            again.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
            <Link href="/book/test" className="btn btn-primary">
              Take the three-minute test
            </Link>
            <Link href="#contents" className="mono" style={{ fontSize: 15, color: "var(--ink)" }}>
              Or see the chapters
            </Link>
          </div>
        </div>
        <BlurDemo faces={demo} />
      </section>

      <section className="wrap flex flex-col gap-6" style={{ paddingBottom: "clamp(48px, 6vw, 88px)" }}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 className="h2">Twenty minutes, four steps</h2>
          <p className="small" style={{ fontSize: 13 }}>
            Your progress is kept in this browser only.
          </p>
        </div>
        <CoursePath />
      </section>

      <section aria-label="Portraits from the book">
        <div className="face-wall">
          {wall.map((f, i) => (
            <img key={`${f.id}-${i}`} src={f.url} alt="Portrait" loading={i < 12 ? "eager" : "lazy"} />
          ))}
        </div>
        <p className="wrap small" style={{ paddingBlock: 14, fontSize: 13 }}>
          36 of the {faces.length} portraits in this book. None of these people exist: every
          portrait is machine-generated.{" "}
          <Link href="/book/about#portraits">How they were made, and what that limits</Link>
        </p>
      </section>

      <section className="wrap flex flex-col gap-8" style={{ paddingTop: "clamp(56px, 7vw, 104px)" }}>
        <div className="flex flex-col gap-3" style={{ maxWidth: 760 }}>
          <p className="eyebrow">What sixty years of research says</p>
          <h2 className="h2">The blur is real, it is learned, and it is not about the faces.</h2>
        </div>
        <div className="numbers">
          <div>
            <span className="n">1.56&times;</span>
            <p>
              more likely to &ldquo;recognise&rdquo; a stranger you have never seen, when the
              stranger is from a group you did not grow up among.
            </p>
            <p className="small">Meissner &amp; Brigham 2001. 91 samples, 4,996 people.</p>
          </div>
          <div>
            <span className="n">9 months</span>
            <p>
              the age by which babies, who start out telling faces of every group apart, have
              narrowed to the faces they see every day.
            </p>
            <p className="small">Kelly et al. 2007, 2009. Infants in England and in China.</p>
          </div>
          <div>
            <span className="n">0</span>
            <p>
              groups whose faces have been found to be less varied overall. What differs is where
              the variety sits, and whether you learned to read it.
            </p>
            <p className="small">Goldstein 1979, reviewed in Meissner &amp; Brigham 2001.</p>
          </div>
        </div>
        <p style={{ maxWidth: 760, fontSize: 20, lineHeight: 1.55, color: "var(--ink-2)" }}>
          The book is also honest about what is not known. Nobody has shown that a few minutes of
          practice undoes what the first years of life built, and some popular explanations of the
          effect failed when they were tested again.{" "}
          <Link href="/book/look">Chapter 3 keeps the score.</Link>
        </p>
      </section>

      <section id="contents" className="wrap split" style={{ paddingBlock: "clamp(56px, 7vw, 104px)" }}>
        <div className="side flex flex-col gap-4">
          <h2 className="h2">Contents</h2>
          <p style={{ color: "var(--ink-2)" }}>
            Six chapters. The first one is about you, so it comes before any explanation.
          </p>
        </div>
        <div className="main" style={{ borderTop: "1px solid var(--ink)" }}>
          {chapters.map((ch) => (
            <Link key={ch.slug} href={`/book/${ch.slug}`} className="toc-row">
              <span className="num">{ch.number}</span>
              <span className="body">
                <span className="title" style={ch.number === "X" ? { fontStyle: "italic" } : undefined}>
                  {ch.title}
                </span>
                <span className="desc">{ch.description}</span>
              </span>
              <span className={`kind ${ch.playable ? "play" : ""}`}>{ch.kind}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="wrap split" style={{ paddingBottom: "clamp(56px, 7vw, 104px)" }}>
        <div className="side">
          <h2 className="h2">What this book is not</h2>
        </div>
        <div className="main flex flex-col gap-5" style={{ maxWidth: 720, fontSize: 20, lineHeight: 1.6 }}>
          <p>
            People have measured faces before, to sort human beings into types and rank them. That
            work was called race science. It was wrong on the facts and it was used to justify
            slavery, colonial rule and genocide.
          </p>
          <p>
            This book does the opposite. It never describes what a group&rsquo;s faces are like and
            never compares groups with each other. The only thing it measures is you, the viewer:
            what your eyes were trained on, and what they can still learn.
          </p>
          <p>
            <Link href="/book/about">Read the full statement, and the limits of our method</Link>
          </p>
        </div>
      </section>

      <section className="night wrap flex flex-col gap-12" style={{ paddingBlock: "clamp(56px, 7vw, 104px)" }}>
        <div className="flex flex-col gap-4" style={{ maxWidth: 760 }}>
          <p className="eyebrow">An open book</p>
          <h2 className="h2" style={{ fontSize: "clamp(32px, 4vw, 60px)" }}>
            Don&rsquo;t take our word for it. Check it, then change it.
          </h2>
        </div>
        <div className="cards-3">
          <div>
            <h3 className="h3" style={{ fontSize: 26 }}>
              Every claim has a source
            </h3>
            <p>
              Citations sit in the margin beside the sentence they support. A claim without one is
              flagged in the open until someone finds the study or removes the claim.
            </p>
            <Link href="/book/illusion" className="mono" style={{ fontSize: 14 }}>
              See it on a chapter page
            </Link>
          </div>
          <div>
            <h3 className="h3" style={{ fontSize: 26 }}>
              Every page can be edited
            </h3>
            <p>
              Each chapter is one file. &ldquo;Suggest an edit&rdquo; on any page opens that file,
              and corrections are welcome from anyone.
            </p>
            <a href={GITHUB_URL} className="mono" style={{ fontSize: 14 }}>
              Open the repository
            </a>
          </div>
          <div>
            <h3 className="h3" style={{ fontSize: 26 }}>
              The faces are synthetic
            </h3>
            <p>
              The portraits come from an image generator, so nobody&rsquo;s likeness is used. It
              also means they show a model&rsquo;s idea of people, not a sample of real ones. The
              limits are written up in full.
            </p>
            <Link href="/book/about#portraits" className="mono" style={{ fontSize: 14 }}>
              Read the method and its limits
            </Link>
          </div>
        </div>
        <div
          className="small flex flex-wrap items-center justify-between gap-x-8 gap-y-3"
          style={{ borderTop: "1px solid var(--muted)", paddingTop: 24, fontSize: 13 }}
        >
          <span>Written by Youssef Hassan and contributors</span>
          <Link href="/book/contribute">Add your name</Link>
        </div>
      </section>
    </div>
  );
}
