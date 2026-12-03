import type { Metadata } from "next";
import { ChapterNav } from "@/components/ChapterNav";
import { JourneyGlobe } from "@/components/JourneyGlobe";
import { SiteHeader } from "@/components/SiteHeader";
import { editUrl } from "@/lib/chapters";

export const metadata: Metadata = { title: "The journey | Faces of Humanity" };

export default function JourneyPage() {
  const edit = editUrl("journey");
  return (
    <>
      <SiteHeader editHref={edit} />
      <header className="article" style={{ maxWidth: 1200, paddingBottom: 32, margin: 0 }}>
        <div className="flex flex-col gap-5" style={{ maxWidth: 860 }}>
          <p className="eyebrow accent">Chapter 6</p>
          <h1 className="display">The journey</h1>
          <p className="lede">
            The sets of faces in the test are not separate kinds of people. They are places where
            one long walk paused. Step through it, and turn the globe as you go.
          </p>
        </div>
      </header>

      <JourneyGlobe />

      <article className="article" style={{ maxWidth: 1200 }}>
        <div className="numbers" style={{ maxWidth: 1040 }}>
          <div>
            <span className="n">93&ndash;95%</span>
            <p>
              of human genetic variation is found between individuals inside any one population.
              Only 3 to 5% separates the major regions of the world.
            </p>
            <p className="small">Rosenberg et al. 2002, Science 298.</p>
          </div>
          <div>
            <span className="n">85%</span>
            <p>
              of the fall in a population&rsquo;s genetic diversity is accounted for by one thing:
              how far it lives, on foot, from East Africa.
            </p>
            <p className="small">Prugnolle, Manica &amp; Balloux 2005, Current Biology 15.</p>
          </div>
          <div>
            <span className="n">6,000</span>
            <p>
              skulls from over 100 populations show the same pattern in bone: variety in the shape
              of the head and face thins with distance from Africa.
            </p>
            <p className="small">Manica, Amos, Balloux &amp; Hanihara 2007, Nature 448.</p>
          </div>
        </div>

        <div className="with-note">
          <div className="prose">
            <h2>Features follow people</h2>
            <p>
              The shape of the skull and the bones of the face change gradually from place to place.
              Neighbours on the route share more than strangers at its two ends, and most of the
              differences record who descended from whom, not what climate they lived in. There is
              no line on the globe where one kind of face ends and another begins.
            </p>
            <p>
              A few features do carry a mark of climate. The width of the nostrils tracks
              temperature and humidity. Skin colour tracks sunlight so closely that similar tones
              arose separately in unrelated peoples, and the whole range from light to very dark is
              found inside Africa. The feature people lean on most to sort each other is among the
              worst guides to who is related to whom.
            </p>
            <h2>What the walk does not show</h2>
            <p>
              It does not show races forming. Each group that moved on carried a sample of the
              variety behind it, kept trading people with its neighbours, and often moved back.
              Ancestry is real and can be read from DNA, but it is graded, overlapping and mostly
              shared. The American Association of Biological Anthropologists puts it this way:
              &ldquo;Race constitutes an arbitrary and artificial division of continuous
              variation.&rdquo;
            </p>
            <blockquote className="pull">
              You were raised at one stop on the route. Your eyes learned that stop. The rest can
              still be learned.
            </blockquote>
          </div>
          <aside className="notes">
            <p className="note">
              <b>1</b> Betti, Balloux, Amos, Hanihara &amp; Manica (2009). Distance from Africa, not
              climate, explains within-population phenotypic diversity in humans.{" "}
              <i>Proceedings of the Royal Society B</i>, 276, 809&ndash;814. These studies measure
              skulls, not living faces.
            </p>
            <p className="note">
              <b>2</b> Zaidi et al. (2017). Investigating the case of human nose shape and climate
              adaptation. <i>PLoS Genetics</i>, 13(3), e1006616.
            </p>
            <p className="note">
              <b>3</b> Jablonski &amp; Chaplin (2010). Human skin pigmentation as an adaptation to
              UV radiation. <i>PNAS</i>, 107, 8962&ndash;8968. Crawford et al. (2017).{" "}
              <i>Science</i>, 358, eaan8433.
            </p>
            <p className="note">
              <b>4</b> AABA Statement on Race and Racism (2019).
            </p>
            <div className="flag">
              <strong>Dates are ranges</strong>
              Several steps on the globe are actively disputed, and new digs move them. The sources
              under each step were checked by title and journal, not all read in full.{" "}
              <a href={edit}>Correct one</a>
            </div>
          </aside>
        </div>

        <div style={{ maxWidth: 900 }}>
          <ChapterNav slug="journey" />
        </div>
      </article>
    </>
  );
}
