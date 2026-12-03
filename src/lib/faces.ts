import fs from "fs";
import path from "path";
import type { Face } from "./faceTypes";

let cache: Face[] | null = null;

/** Server-only: the portrait index that ships in public/data. */
export function getFaces(): Face[] {
  if (cache) return cache;
  const file = path.join(process.cwd(), "public", "data", "face-dataset.json");
  const raw = JSON.parse(fs.readFileSync(file, "utf8")) as {
    faces: { id: string; url: string; url2?: string; population: string; gender: string }[];
  };
  cache = raw.faces.map((f) => ({
    id: f.id,
    url: f.url,
    url2: f.url2 ?? f.url,
    population: f.population,
    gender: f.gender === "male" ? "male" : "female",
  }));
  return cache;
}
