import type { Metadata } from "next";
import { GazeFigure } from "@/components/GazeFigure";
import { SiteHeader } from "@/components/SiteHeader";
import { StripGame } from "@/components/StripGame";
import { editUrl } from "@/lib/chapters";
import { getFaces } from "@/lib/faces";

export const metadata: Metadata = { title: "Where you look | Faces of Humanity" };

export default function LookPage() {
  const edit = editUrl("look");
  return (
    <>
      <SiteHeader editHref={edit} />
      <article className="article" style={{ paddingBottom: 40 }}>
        <header className="flex flex-col gap-5" style={{ maxWidth: 900 }}>
          <p className="eyebrow accent">Chapter 3</p>
          <h1 className="display">Where you look</h1>
          <p style={{ fontSize: "clamp(22px, 2.2vw, 30px)", lineHeight: 1.25, fontStyle: "italic", color: "var(--ink-2)" }}>
            Which details you reach for, and what happens when they stop working
          </p>
        </header>

        <div className="with-note">
          <div className="prose">
            <p>
              Ask people to describe a face and they do not all mention the same things. In a 1975
              study, White observers talked most about hair colour, hair texture and
              eye colour. Black observers in the same study more often mentioned where the hairline
              sat, the size of the eyes, the eyebrows, the ears and the chin.
            </p>
            <p>
              A follow-up six years later added a twist. When every face in the set came from one
              group, observers from Scotland and from Zimbabwe relied on the same details as each
              other. What changed the details was the set of faces: hair colour, length and texture
              came up more for European faces, skin tone and the breadth of the nose more for
              African faces, whoever was describing them.
            </p>
            <p>
              So a detail earns its place by doing work. Where hair colour runs from white-blond to
              black, hair colour is worth checking first. Where nearly everyone has black hair, it
              tells you nothing, and people who grew up there learned to check something else.
            </p>
          </div>
          <aside className="notes">
            <p className="note">
              <b>1</b> Ellis, Deregowski &amp; Shepherd (1975). Descriptions of White and Black
              faces by White and Black subjects. <i>International Journal of Psychology</i>, 10(2),
              119&ndash;123.
            </p>
            <p className="note">
              <b>2</b> Shepherd &amp; Deregowski (1981). Races and faces. <i>British Journal of
              Social Psychology</i>, 20(2), 125&ndash;133.
            </p>
            <div className="flag">
              <strong>Checked second-hand</strong>
              The lists of details in both studies are taken from a later paper&rsquo;s summary
              (Wittwer et al. 2019), not from the originals. <a href={edit}>Have the originals?</a>
            </div>
          </aside>
        </div>

        <div className="with-note">
          <div className="prose">
            <h2>The eyes move differently too</h2>
            <p>
              In 2008 a team tracked the eyes of people learning and recognising faces. Observers
              raised in Western Europe looked mostly at the eyes and the mouth, in a triangle.
              Observers raised in East Asia looked mostly at the centre of the face, around the
              nose. Both groups did this whatever kind of face was on the screen, and both
              recognised faces equally well.
            </p>
          </div>
          <aside className="notes">
            <p className="note">
              <b>3</b> Blais, Jack, Scheepers, Fiset &amp; Caldara (2008). Culture shapes how we
              look at faces. <i>PLoS ONE</i>, 3(8), e3022. 14 observers in each group.
            </p>
          </aside>
        </div>

        <GazeFigure />

        <div className="with-note">
          <div className="prose">
            <p>
              Looking at the nose is not the same as using the nose. When the same team let
              observers see only a small window around the point they were looking at, the East
              Asian observers moved their gaze to the eyes and mouth like everyone else. From the
              centre of a face you can take in the eyes and the mouth at once, out of the corner of
              your eye. Later work also found the difference between groups to be small next to the
              difference between one individual and the next.
            </p>
            <h2>The tempting conclusion, and why we do not draw it</h2>
            <p>
              It would be neat to finish like this: you fail with unfamiliar faces because you
              check the wrong feature, so here is the right feature for each group. This book was
              first drafted that way. The evidence does not support it.
            </p>
          </div>
          <aside className="notes">
            <p className="note">
              <b>4</b> Caldara, Zhou &amp; Miellet (2010). Putting culture under the
              &lsquo;spotlight&rsquo; reveals universal information use for face recognition.{" "}
              <i>PLoS ONE</i>, 5(3), e9708.
            </p>
            <p className="note">
              <b>5</b> Arizpe, Kravitz, Walsh, Yovel &amp; Baker (2016). Differences in looking at
              own- and other-race faces are subtle and analysis-dependent. <i>PLoS ONE</i>, 11(2),
              e0148253. Or, Peterson &amp; Eckstein (2015). <i>Journal of Vision</i>, 15(13).
            </p>
          </aside>
        </div>

        <div className="ledger">
          <div>
            <h3 style={{ color: "var(--blue)" }}>Holds up</h3>
            <ul>
              <li>
                People describe faces using different details, and the details follow the faces
                they are used to.
                <span className="src">Ellis 1975 · Shepherd &amp; Deregowski 1981</span>
              </li>
              <li>
                Gaze patterns differ between people raised in different places.
                <span className="src">Blais et al. 2008</span>
              </li>
              <li>
                With unfamiliar kinds of face, everyone leans harder on hair and outline.
                <span className="src">Wong, Stephen &amp; Keeble 2020</span>
              </li>
            </ul>
          </div>
          <div>
            <h3>Plausible, never tested directly</h3>
            <ul>
              <li>
                That viewers raised among varied hair and eye colour fail elsewhere because they
                keep checking hair and eye colour.
                <span className="src">No experiment found that removes those cues and measures the gap</span>
              </li>
              <li>
                That each group of faces has its own best feature to check.
                <span className="src">Michel et al. 2013: &ldquo;no direct and clear evidence&rdquo;</span>
              </li>
            </ul>
          </div>
          <div>
            <h3>Failed when repeated</h3>
            <ul>
              <li>
                Training White viewers to attend to the nose, mouth and chin of Black faces removed
                the gap in one 2006 study. An independent repeat in 2019 found the gap grew.
                <span className="src">Hills &amp; Lewis 2006 · Wittwer et al. 2019</span>
              </li>
              <li>
                Simply telling people to look at individuals more carefully.
                <span className="src">Wan et al. 2015 · Cruz et al. 2023</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="with-note">
          <div className="prose">
            <h2>What is left</h2>
            <p>
              No shortcut feature, then. What the research does support is plainer: you read
              familiar faces richly and from several places at once, and unfamiliar ones thinly,
              grabbing at hair and outline. The game below takes those away. You get one narrow
              strip of the face, the eyes or the nose and mouth, and have to find the person from
              that alone.
            </p>
            <p>
              It will not tell you which feature to use. It will show you which part of a face you
              can already read, and which you have been leaving unread.
            </p>
          </div>
        </div>
      </article>

      <StripGame faces={getFaces()} />
    </>
  );
}
