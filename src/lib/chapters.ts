export const GITHUB_URL = "https://github.com/youssefhassan/faces-of-humanity";

export interface Chapter {
  slug: string;
  number: string;
  title: string;
  description: string;
  kind: string;
  playable: boolean;
  /** Path of the source file, for "Suggest an edit" links. */
  source: string;
}

export const chapters: Chapter[] = [
  {
    slug: "test",
    number: "1",
    title: "The test",
    description:
      "Twelve faces, two seconds each. Then pick them out again and see where your memory thins.",
    kind: "Experiment",
    playable: true,
    source: "src/components/RecognitionTest.tsx",
  },
  {
    slug: "illusion",
    number: "2",
    title: "The illusion",
    description:
      "You were born able to tell every face apart. Before your first birthday you had specialised in the ones around you.",
    kind: "Essay",
    playable: false,
    source: "src/app/book/illusion/page.tsx",
  },
  {
    slug: "look",
    number: "3",
    title: "Where you look",
    description:
      "Find a person through a narrow slot, eyes only or mouth only, and learn which part of a face you never read.",
    kind: "Game",
    playable: true,
    source: "src/components/StripGame.tsx",
  },
  {
    slug: "training",
    number: "4",
    title: "The training",
    description:
      "Two drills on the set you blurred most: learn six people by name, then find one person in a growing line-up.",
    kind: "Practice",
    playable: true,
    source: "src/components/Training.tsx",
  },
  {
    slug: "retest",
    number: "5",
    title: "The retest",
    description:
      "The same test with new people, set beside your first score. See whether your eyes moved.",
    kind: "Experiment",
    playable: true,
    source: "src/components/RecognitionTest.tsx",
  },
  {
    slug: "journey",
    number: "6",
    title: "The journey",
    description:
      "Features follow people. Turn the globe through one long walk and see why the boxes we sort faces into do not hold.",
    kind: "Globe",
    playable: true,
    source: "src/lib/journey.ts",
  },
  {
    slug: "contribute",
    number: "X",
    title: "Your chapter",
    description: "Unwritten. Propose one, correct one, or translate one.",
    kind: "Open",
    playable: false,
    source: "src/app/book/contribute/page.tsx",
  },
];

export function getChapter(slug: string): Chapter {
  const ch = chapters.find((c) => c.slug === slug);
  if (!ch) throw new Error(`Unknown chapter: ${slug}`);
  return ch;
}

export function neighbours(slug: string): { prev?: Chapter; next?: Chapter } {
  const i = chapters.findIndex((c) => c.slug === slug);
  return { prev: chapters[i - 1], next: chapters[i + 1] };
}

export function editUrl(slug: string): string {
  return `${GITHUB_URL}/blob/main/${getChapter(slug).source}`;
}
