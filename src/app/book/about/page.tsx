import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";
import { GITHUB_URL } from "@/lib/chapters";

export const metadata: Metadata = { title: "What this book is not | Faces of Humanity" };

export default function AboutPage() {
  const edit = `${GITHUB_URL}/blob/main/src/app/book/about/page.tsx`;
  return (
    <>
      <SiteHeader editHref={edit} />
      <article className="article">
        <header className="flex flex-col gap-5" style={{ maxWidth: 900 }}>
          <p className="eyebrow accent">Read this first if you are uneasy</p>
          <h1 className="display">What this book is not</h1>
        </header>

        <div className="prose">
          <p>
            People have measured faces before, to sort human beings into types and rank them. That
            work was called race science. It measured skulls and noses, it read character into
            features, and it was used to justify slavery, colonial rule and genocide. It was wrong
            on the facts as well as in its purpose.
          </p>
          <p>
            A book about faces and human groups owes its readers a clear account of how it differs.
            Here is ours.
          </p>

          <h2>The viewer is the subject</h2>
          <p>
            Race science studied the people being looked at. This book studies the person looking.
            Every test and game here produces a fact about you: what you remember, where your gaze
            goes, how fast you improve. None of them produces a fact about anyone&rsquo;s face.
          </p>

          <h2>Rules we hold ourselves to</h2>
          <p>
            We do not rank groups, and we do not list features that are supposed to belong to one.
            We do not publish measurements of faces. We do not connect anything about a face to
            ability, character or worth.
          </p>
          <p>
            Some of the research we cite does compare sets of faces: which details people mention
            when they describe them, or how much hair colour varies from one region to another.
            Where that bears on why a viewer goes wrong, we report it, with its source, its sample
            and its limits. Where a popular explanation has failed when tested, we say that too.
          </p>
          <p>
            An earlier draft of this book broke these rules. It had a table of which features vary
            in which population and a chart of facial measurements by group. Both were removed.
          </p>

          <h2>Why there are sets at all</h2>
          <p>
            The test needs faces the reader has seen often and faces the reader has seen rarely, so
            the portraits are grouped into sets. Those sets are a tool for the test and nothing
            more. They are rough, recent and leaky, and the{" "}
            <Link href="/book/journey">last chapter</Link> explains why no real line separates them.
            The test never shows you a label: you tell us which faces are familiar to you.
          </p>

          <h2 id="portraits">The portraits, and what they limit</h2>
          <p>
            Every portrait was produced by an image generator. Nobody&rsquo;s likeness is used and
            nobody was photographed without consent. The cost is real: a generator asked for a
            person from somewhere returns its own stereotype of that person, learned from whatever
            pictures it was trained on. The portraits therefore work as practice material and are
            evidence of nothing.
          </p>
          <p>
            There is a sharper problem. Image generators make less varied faces for some groups than
            for others. One study of a widely used generator found its faces for some groups far
            more alike than its faces for others, and the gap narrowed only after retraining on a
            more balanced set of photographs. So if you score lower on one set here, part of the
            reason may be the pictures and not your eyes. Our portraits are also tightly cropped,
            the same age and the same expression, which removes hair, outline and much else that
            people use to tell each other apart. Better portraits, and photographs of real people
            who have agreed to take part, are the first thing on the list.
          </p>
          <p className="note">
            AlDahoul, Rahwan &amp; Zaki (2024). AI-generated faces influence gender stereotypes and
            racial homogenization. arXiv:2402.01002. Miller et al. (2023). AI hyperrealism.{" "}
            <i>Psychological Science</i>, 34(12).
          </p>

          <h2>The games are demonstrations</h2>
          <p>
            A dozen faces cannot diagnose anyone. Your scores will wobble from one run to the next.
            The research behind the book uses hundreds of trials and many participants; our games
            let you feel the effect, and the sources in the margins are where the evidence lives.
          </p>

          <h2>If we get it wrong</h2>
          <p>
            This is an open book. If a page slips from the standard above,{" "}
            <a href={`${GITHUB_URL}/issues`}>open an issue</a> or edit the page yourself. Criticism
            from people who study this history, and from people who have been on the receiving end
            of it, is the review we most want.
          </p>
        </div>

        <div className="actions" style={{ justifyContent: "flex-start" }}>
          <Link href="/book/test" className="btn btn-primary">
            Take the test
          </Link>
          <Link href="/#contents" className="btn btn-ghost">
            Contents
          </Link>
        </div>
      </article>
    </>
  );
}
