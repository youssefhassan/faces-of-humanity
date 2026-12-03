import type { Metadata } from "next";
import Link from "next/link";
import { ChapterNav } from "@/components/ChapterNav";
import { FaceSpaceFigure } from "@/components/FaceSpaceFigure";
import { NarrowingFigure } from "@/components/NarrowingFigure";
import { SiteHeader } from "@/components/SiteHeader";
import { editUrl } from "@/lib/chapters";

export const metadata: Metadata = { title: "The illusion | Faces of Humanity" };

export default function IllusionPage() {
  const edit = editUrl("illusion");
  return (
    <>
      <SiteHeader editHref={edit} />
      <article className="article">
        <header className="flex flex-col gap-5" style={{ maxWidth: 900 }}>
          <p className="eyebrow accent">Chapter 2</p>
          <h1 className="display">The illusion</h1>
          <p style={{ fontSize: "clamp(22px, 2.2vw, 30px)", lineHeight: 1.25, fontStyle: "italic", color: "var(--ink-2)" }}>
            Why faces you rarely see run together, and why the faces are not the reason
          </p>
          <div className="byline">
            <span>By Youssef Hassan</span>
            <a href={edit}>Suggest an edit</a>
            <a href="#sources">Sources</a>
          </div>
        </header>

        <div className="with-note">
          <div className="prose">
            <p>
              People are better at recognising faces from groups they see often than from groups
              they rarely see. Psychologists call it the other-race effect, or own-race bias. It
              has been measured since the 1960s, in dozens of countries, and it runs in every
              direction: whoever you are, the faces you grew up without are the ones you confuse.
            </p>
            <p>
              The mistake has a particular shape. You do not simply forget unfamiliar faces. You
              recognise people you have never met. Shown a stranger, you say: yes, that one, I saw
              them before.
            </p>
          </div>
          <aside className="notes">
            <p className="note">
              <b>1</b> Meissner &amp; Brigham (2001). Thirty years of investigating the own-race
              bias in memory for faces. <i>Psychology, Public Policy, and Law</i>, 7(1), 3&ndash;35.
            </p>
            <p className="note">
              <b>2</b> Lee &amp; Penrod (2022). Three-level meta-analysis of the other-race bias in
              facial identification. <i>Applied Cognitive Psychology</i>, 36(5), 1106&ndash;1130.
            </p>
          </aside>
        </div>

        <div className="numbers">
          <div>
            <span className="n">1.4&times;</span>
            <p>more likely to correctly recognise a face from your own group than one from another.</p>
          </div>
          <div>
            <span className="n">1.56&times;</span>
            <p>more likely to wrongly &ldquo;recognise&rdquo; a stranger when the stranger is from another group.</p>
          </div>
          <div>
            <span className="n">4,996</span>
            <p>people in the 91 samples those two figures come from. A 2022 review of 159 papers found the effect still there.</p>
          </div>
        </div>

        <div className="with-note">
          <div className="prose">
            <h2>The faces are not the reason</h2>
            <p>
              The obvious explanation is that some groups really do look more alike. It has been
              checked. A comparison of face measurements from White, Black and Japanese samples
              found no group whose faces were less varied overall, and a review of thirty years of
              research called the idea a hypothesis that has found little support.
            </p>
            <p>
              What does differ from place to place is where the variety sits. Hair and eye colour
              vary far more in Europe than in most other regions. Skin tone varies more within
              sub-Saharan Africa than anywhere else. So the honest sentence is this: no group is
              less varied, but groups are varied in different places.
            </p>
            <p>
              The sharpest test used faces that were built to be identical in structure and
              differed only in skin tone. Viewers still judged the faces they took to be from
              another group as more alike. The crowding was in the viewer.
            </p>
          </div>
          <aside className="notes">
            <p className="note">
              <b>3</b> Goldstein (1979). Race-related variation of facial features: anthropometric
              data I. <i>Bulletin of the Psychonomic Society</i>, 13(3), 187&ndash;190. An old,
              short paper using earlier surveys; no modern study has repeated it.
            </p>
            <p className="note">
              <b>4</b> Relethford (2000). Human skin color diversity is highest in sub-Saharan
              African populations. <i>Human Biology</i>, 72(5). Katsara &amp; Nothnagel (2019).{" "}
              <i>Forensic Science International: Genetics</i>, 39.
            </p>
            <p className="note">
              <b>5</b> Papesh &amp; Goldinger (2010). A multidimensional scaling analysis of own-
              and cross-race face spaces. <i>Cognition</i>, 116(2), 283&ndash;288.
            </p>
          </aside>
        </div>

        <FaceSpaceFigure />

        <div className="with-note">
          <div className="prose">
            <h2>A map drawn for one neighbourhood</h2>
            <p>
              The leading account is that you keep faces on a kind of map. Its axes are whatever
              best separated the faces you met while the map was being drawn. Faces from your own
              surroundings land far apart on it. Faces that differ from each other in ways your map
              has no axis for land in a heap, and things in a heap get confused.
            </p>
            <p>
              Nothing in this account says which axes anyone uses. That part is less settled than
              popular summaries suggest, and the next chapter goes through what has and has not
              held up.
            </p>
          </div>
          <aside className="notes">
            <p className="note">
              <b>6</b> Valentine (1991). A unified account of the effects of distinctiveness,
              inversion, and race in face recognition. <i>Quarterly Journal of Experimental
              Psychology</i>, 43A(2), 161&ndash;204.
            </p>
          </aside>
        </div>

        <div className="with-note">
          <div className="prose">
            <h2>You were not born this way</h2>
            <p>
              At three months, babies in the best-known study told individuals apart in every group
              of faces they were shown. At six months, in only some. At nine months, only in the
              group they saw every day. The brain tunes itself to the faces around it in the same
              months that it tunes itself to the sounds of the language it hears.
            </p>
          </div>
          <aside className="notes">
            <p className="note">
              <b>7</b> Kelly et al. (2007). The other-race effect develops during infancy.{" "}
              <i>Psychological Science</i>, 18(12), 1084&ndash;1089. Kelly et al. (2009).{" "}
              <i>Journal of Experimental Child Psychology</i>, 104(1), 105&ndash;114.
            </p>
          </aside>
        </div>

        <NarrowingFigure />

        <div className="with-note">
          <div className="prose">
            <p>
              The narrowing can be held off. Babies whose parents went through a picture book of
              unfamiliar faces with them, for about an hour in total between six and nine months,
              kept the ability. And it bends later too: children adopted from East Asia into White
              families in Belgium recognised both kinds of face equally well, where their
              classmates showed the usual gap.
            </p>
            <h2>How long the window stays open</h2>
            <p>
              Childhood counts for much more than adulthood. In one study of 373 students, having
              classmates from another group in primary school predicted a smaller gap as an adult.
              Contact in the teenage years and after did not, and people who moved countries as
              adults kept their gap for years. Across all the studies, how much contact adults say
              they have with another group explains about 2% of the differences between them.
            </p>
            <p>
              That is a sobering number for a book with a training chapter, so here it is plainly.
              Adults can improve, and chapter four uses the method with the best record. But the
              improvement is slow, and nobody has shown that a few minutes of practice undoes
              something built in the first years of life.
            </p>
          </div>
          <aside className="notes">
            <p className="note">
              <b>8</b> Heron-Delaney et al. (2011). Perceptual training prevents the emergence of
              the other race effect during infancy. <i>PLoS ONE</i>, 6(5), e19858. 16 infants per
              group.
            </p>
            <p className="note">
              <b>9</b> de Heering, de Liedekerke, Deboni &amp; Rossion (2010). The role of
              experience during childhood in shaping the other-race effect.{" "}
              <i>Developmental Science</i>, 13(1), 181&ndash;187. 23 adopted children.
            </p>
            <p className="note">
              <b>10</b> McKone et al. (2019). A critical period for faces. <i>Scientific Reports</i>,
              9, 12820. Singh et al. (2022). <i>Psychological Bulletin</i>, 148. The exact age at
              which the window closes is not established.
            </p>
          </aside>
        </div>

        <div className="with-note">
          <div className="prose">
            <h2>Category first, person second</h2>
            <p>
              Something else happens besides perception. With a familiar kind of face you go
              straight to who it is. With an unfamiliar kind you tend to register the group and
              stop. The group becomes the main thing you store about the face.
            </p>
            <p>
              This is not a measure of prejudice. Across fourteen studies, people&rsquo;s racial
              attitudes had no relationship with the size of their recognition gap. It is also not
              fixed by good intentions: telling people about the effect and asking them to try
              harder worked in one well-known experiment and then failed in larger repeats.
            </p>
          </div>
          <aside className="notes">
            <p className="note">
              <b>11</b> Hugenberg, Young, Bernstein &amp; Sacco (2010). The categorization-individuation
              model. <i>Psychological Review</i>, 117(4), 1168&ndash;1187. Levin (2000).{" "}
              <i>Journal of Experimental Psychology: General</i>, 129(4).
            </p>
            <p className="note">
              <b>12</b> Wan, Crookes, Reynolds, Irons &amp; McKone (2015). <i>Cognition</i>, 144.
              Five studies, 480 people.
            </p>
          </aside>
        </div>

        <div className="with-note">
          <div className="prose">
            <h2>It works both ways</h2>
            <p>
              Someone raised among faces unlike yours has the same trouble with your group that you
              have with theirs. Neither group is the uniform one. Each viewer is expert in one
              neighbourhood of faces and a beginner in the rest.
            </p>
            <blockquote className="pull">
              &ldquo;They all look the same&rdquo; is not a statement about them. It is a report on
              your own training.
            </blockquote>
          </div>
        </div>

        <div className="callout">
          <span className="eyebrow accent">Why this matters outside a game</span>
          <p style={{ fontSize: 24, lineHeight: 1.35, fontWeight: 500 }}>
            The review most of these numbers come from was written for courts. The stranger you
            &ldquo;recognise&rdquo; may be standing in a police line-up.
          </p>
          <Link href="/book/look" className="mono" style={{ fontSize: 14 }}>
            Next: where you look, and what you skip
          </Link>
        </div>

        <section id="sources" className="flex flex-col gap-3" style={{ borderTop: "1px solid var(--ink)", paddingTop: 20, maxWidth: 900 }}>
          <h2 className="eyebrow" style={{ color: "var(--ink)" }}>
            This page is open
          </h2>
          <p className="small" style={{ fontSize: 13, maxWidth: "80ch" }}>
            12 notes, 18 sources. Several were checked from their abstracts or from later
            papers&rsquo; descriptions and not read in full, among them Goldstein (1979) and Papesh
            &amp; Goldinger (2010). If you have access to one and it says something else, tell us.
          </p>
          <div className="small flex flex-wrap gap-x-8 gap-y-2" style={{ fontSize: 13 }}>
            <a href={edit}>Edit this page</a>
            <a href={edit}>Report an error</a>
            <Link href="/book/about">What this book will not do</Link>
          </div>
        </section>

        <div style={{ maxWidth: 900 }}>
          <ChapterNav slug="illusion" />
        </div>
      </article>
    </>
  );
}
