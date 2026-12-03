const AGES = [
  { age: "3 months", told: 4 },
  { age: "6 months", told: 2 },
  { age: "9 months", told: 1 },
];

/** Kelly et al. (2007): how many of four face groups infants could tell individuals apart in. */
export function NarrowingFigure() {
  return (
    <figure className="figure">
      <p className="fig-title">The narrowing, in the first year of life</p>
      <div className="narrowing">
        {AGES.map((a) => (
          <div key={a.age}>
            <div className="narrowing-dots" role="img" aria-label={`${a.told} of 4 groups`}>
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className={i < a.told ? "on" : ""} />
              ))}
            </div>
            <p className="narrowing-n">
              {a.told} <span>of 4</span>
            </p>
            <p className="mono" style={{ fontSize: 13 }}>
              {a.age}
            </p>
          </div>
        ))}
      </div>
      <figcaption>
        Number of face groups, out of four, in which infants looked reliably longer at a new
        face than at one they had just been shown. 192 White infants in Sheffield, 16 per group and
        age. A second study of 135 Chinese infants in China found the same narrowing, toward
        Chinese faces. The decline is relative: on average babies keep some ability with other
        faces. Kelly et al. 2007, 2009.
      </figcaption>
    </figure>
  );
}
