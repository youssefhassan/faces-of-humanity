# Faces of Humanity

> **Status: discontinued.** This project is no longer being developed. The code, the text, the
> research notes and the portraits are left here, complete and working, for anyone who wants to
> read them, run them or build on them. Issues and pull requests may not get an answer.

An open-source, interactive book about why faces from unfamiliar groups blur together, and how the blur lifts with practice.

**They don't all look the same. You learned where to look.**

## Why this exists

"They all look the same" is something people say about groups they did not grow up among. It is
usually heard as a remark about those faces. The research says it is a fact about the person
looking: faces you rarely see blur together because your eyes were trained on other faces, and
the blur is learned.

- People are about 1.56 times more likely to "recognise" a stranger they have never seen when the stranger is from a group they did not grow up among (Meissner & Brigham 2001, 91 samples, 4,996 people).
- Babies start out telling faces of every group apart and have narrowed to the faces they see every day by about nine months (Kelly et al. 2007, 2009).
- No group's faces have been found to be less varied overall. What differs is where the variety sits, and whether you learned to read it (Goldstein 1979, reviewed in Meissner & Brigham 2001).

The book was built to let a reader feel this for themselves instead of being told it, and then
to see whether practice changes anything.

## What it tries to do

The book is a short course, about twenty minutes, and each step has something to play:

1. **Test.** A three-minute recognition test gives you one score for each of three sets of faces and finds the set you blur most. It comes before any explanation.
2. **Understand.** *The illusion* and *Where you look* explain where the gap comes from: early exposure, not the faces. They also keep score of which popular explanations failed when tested.
3. **Train.** Two drills on your weakest set: learn six people by name, then find one person in a growing line-up.
4. **Retest.** The same test with new people, set beside your first score, with the trained set compared against the untrained ones.

*The journey* closes the book with a globe of human dispersal and the evidence that the boxes we sort faces into are not natural divisions.

Every claim is meant to carry a source beside the sentence it supports, and the book says what
is not known. Nobody has shown that a few minutes of practice undoes what the first years of
life built.

## What this book is not

**It is not race science.** People have measured faces before, to sort human beings into types
and rank them. That work was wrong on the facts, and it was used to justify slavery, colonial
rule and genocide. This book does the opposite:

- **The viewer is the subject.** Every test and game produces a fact about you: what you remember, where your gaze goes, how fast you improve. None of them produces a fact about anyone's face.
- **No ranking and no feature lists.** The book does not rank groups, does not list features that are supposed to belong to one, and does not publish measurements of faces. An earlier draft broke this rule with a table of features by population and a chart of facial measurements by group; both were removed.
- **The sets are a tool for the test.** The test needs faces a reader has seen often and faces they have seen rarely, so the portraits are grouped. The groups are rough and leaky, the test never shows a label, and the last chapter explains why no real line separates them.
- **It is not a diagnosis.** A dozen faces cannot measure anyone. Scores wobble from one run to the next. The games let you feel the effect; the evidence is in the cited studies.
- **It is not a proven treatment.** The drills follow the training method with the best record in the literature, in a few minutes. The studies took hours, and their gains in remembering faces later were weak.

The full statement, and the limits of the method, are in [`src/app/book/about/page.tsx`](src/app/book/about/page.tsx).

## The portraits

None of the people in `public/faces` exist. All 468 were generated on a laptop with open image
models (Z-Image Turbo and Qwen-Image 2.1), and each person has two photographs so that the test
can show a different picture from the one that was studied.

They are practice material, not evidence about real people. A generator asked for a person from
somewhere returns its own stereotype of that person, and generators are known to make less
varied faces for some groups than for others. If you score lower on one set, part of the reason
may be the pictures and not your eyes. Photographs of real people who agreed to take part would
have been the next step.

## The research

The claims in the book come from a literature review done in November 2026. The working notes are in [`research_notes/`](research_notes) and the synthesis in [`reports/`](reports). Each note says how every source was checked: read in full, abstract only, or second-hand. Many could only be checked from abstracts, so corrections from people with journal access are especially welcome.

## Run it on your computer

All you need is [Node.js](https://nodejs.org) 20.9 or newer, which comes with `npm`. There are
no accounts, API keys, databases or settings: the portraits and all the data are in the
repository.

```bash
git clone https://github.com/youssefhassan/faces-of-humanity.git
cd faces-of-humanity
npm install
npm run dev
```

Then open http://localhost:3000. Your scores are kept in your browser only.

To run the faster production version instead of the development server:

```bash
npm run build
npm start
```

## Test it

```bash
npm run check                 # lint, types, data tests, browser tests
npm run test:data             # the portrait index against the files, in under a second
npm run test:e2e              # plays every game in a real browser, about a minute
npx playwright install chromium   # once, before the first browser run (downloads a browser)
```

The browser tests build the site, then play the test, the retest, both drills and the strip
game from the outside, at desktop and phone size, with every portrait arriving late. They
fail if a studied picture is shown again at test, if a face is on show before it has loaded,
if any frame is left without a face between two portraits, or if a score comes out wrong.
To run them against a site that is already up: `FOH_URL=https://… npm run test:e2e`.

GitHub runs the same checks on every push (`.github/workflows/check.yml`).

## Where things live

| Path | What |
| --- | --- |
| `src/app/page.tsx` | Cover and contents |
| `src/app/book/*/page.tsx` | One file per chapter |
| `src/components/RecognitionTest.tsx` | Chapters 1 and 5, the test and the retest |
| `src/components/StripGame.tsx` | Chapter 3, where you look |
| `src/components/Training.tsx`, `NameDrill.tsx`, `FindPerson.tsx` | Chapter 4, the training plan and its two drills |
| `src/components/JourneyGlobe.tsx`, `src/lib/journey.ts` | Chapter 6, the globe and its sourced steps |
| `src/lib/progress.ts` | Scores and progress, kept in the reader's browser only |
| `src/lib/chapters.ts` | Chapter list and order |
| `public/data/face-dataset.json` | Index of the portraits |
| `scripts/generate_portraits.py` | How the portraits were generated (needs `mflux` on an Apple-silicon Mac) |

## Licence

The code is under the [MIT licence](LICENSE). The book text, the research notes and reports, and the portraits are under [Creative Commons Attribution 4.0](LICENSE-CONTENT.md): reuse them freely, with credit.

## Building on it

The project is discontinued, so nobody is reviewing contributions. You are welcome to fork it. If you do, please keep the rule above: the viewer is the subject, and claims need a citation.
