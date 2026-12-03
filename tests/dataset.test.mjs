// Checks the portrait index against the files that ship with the site.
import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const dataset = JSON.parse(fs.readFileSync(path.join(root, "public/data/face-dataset.json"), "utf8"));
const faces = dataset.faces;
const dir = path.join(root, "public/faces");
const files = new Set(fs.readdirSync(dir));
const file = (url) => url.replace("/faces/", "");

test("the count in the index matches the list", () => {
  assert.equal(dataset.totalFaces, faces.length);
});

test("every person has a unique id", () => {
  assert.equal(new Set(faces.map((f) => f.id)).size, faces.length);
});

test("every person has two different photographs, and both files exist", () => {
  for (const f of faces) {
    assert.ok(f.url2, `${f.id} has no second photo`);
    assert.notEqual(f.url, f.url2, `${f.id} uses one photo twice`);
    assert.ok(files.has(file(f.url)), `missing ${f.url}`);
    assert.ok(files.has(file(f.url2)), `missing ${f.url2}`);
  }
});

test("no photograph belongs to two people", () => {
  const urls = faces.flatMap((f) => [f.url, f.url2]);
  assert.equal(new Set(urls).size, urls.length);
});

test("the photo names carry the person's set and gender", () => {
  for (const f of faces) {
    assert.ok(f.id.startsWith(`${f.population}-${f.gender}-`), f.id);
    assert.ok(file(f.url).startsWith(f.id) && file(f.url2).startsWith(f.id), f.id);
  }
});

test("no stray files sit in public/faces", () => {
  const used = new Set(faces.flatMap((f) => [file(f.url), file(f.url2)]));
  assert.deepEqual([...files].filter((name) => !used.has(name)), []);
});

test("every set has enough women and men for a test and a retest", () => {
  // A test takes four of each per set; the retest takes four more it has not shown.
  const counts = {};
  for (const f of faces) counts[`${f.population}|${f.gender}`] = (counts[`${f.population}|${f.gender}`] ?? 0) + 1;
  const sets = new Set(faces.map((f) => f.population));
  assert.ok(sets.size >= 3, "the test needs at least three sets");
  for (const set of sets)
    for (const gender of ["female", "male"])
      assert.ok((counts[`${set}|${gender}`] ?? 0) >= 9, `${set} ${gender}: ${counts[`${set}|${gender}`] ?? 0}`);
});

test("portraits are small enough for a slow connection", () => {
  for (const name of files) {
    const kb = fs.statSync(path.join(dir, name)).size / 1024;
    assert.ok(kb > 3 && kb < 120, `${name} is ${Math.round(kb)} KB`);
  }
});
