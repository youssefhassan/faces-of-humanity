export interface Face {
  id: string;
  url: string;
  /** A second photograph of the same person, shown when they are tested. */
  url2: string;
  population: string;
  gender: "male" | "female";
}

export function shuffle<T>(items: T[]): T[] {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function sample<T>(items: T[], n: number): T[] {
  return shuffle(items).slice(0, n);
}

/** Faces that share a set and gender, so a line-up is made of people who resemble each other. */
export function pools(faces: Face[]): Face[][] {
  const map = new Map<string, Face[]>();
  for (const f of faces) {
    const key = `${f.population}|${f.gender}`;
    const list = map.get(key);
    if (list) list.push(f);
    else map.set(key, [f]);
  }
  return [...map.values()];
}
