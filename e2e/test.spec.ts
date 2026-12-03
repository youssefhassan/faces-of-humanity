import { expect, test, type Page } from "@playwright/test";
import {
  blankFrames,
  expectDrawn,
  expectNoBrokenImages,
  expectNoSidewaysScroll,
  isSecondPhoto,
  person,
  slowFaces,
  src,
  watchForBlanks,
} from "./helpers";

type Strategy = "truthful" | "always-new";

/**
 * Plays the study and judging phases, starting from the first "Remember this
 * person" screen. Returns who was studied and who was judged.
 */
async function play(page: Page, strategy: Strategy) {
  await expect(page.getByRole("heading", { name: "Remember this person." })).toBeVisible();
  await watchForBlanks(page);

  // Note every picture that is on top while the reader is studying.
  await page.evaluate(() => {
    const w = window as unknown as { __study: string[] };
    w.__study = [];
    const tick = () => {
      const studying = document.querySelector("h1")?.textContent?.includes("Remember this person");
      const card = document.querySelector(".deck")?.closest(".flip");
      const top = document.querySelector(".deck img.top")?.getAttribute("src");
      if (studying && card?.classList.contains("is-open") && top && !w.__study.includes(top)) w.__study.push(top);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  await expect(page.getByRole("heading", { name: "Have you seen this person?" })).toBeVisible({ timeout: 60_000 });
  const studied: string[] = await page.evaluate(() => (window as unknown as { __study: string[] }).__study);
  expect(studied, "twelve people are studied").toHaveLength(12);
  expect(studied.every((url) => !isSecondPhoto(url)), "study shows first photos").toBe(true);
  const known = new Set(studied.map(person));

  const top = page.locator(".deck img.top");
  const judged: string[] = [];
  for (let i = 0; i < 24; i++) {
    await expect(top).toHaveCount(1);
    const url = await src(top);
    expect(judged, "no face is judged twice").not.toContain(url);
    expect(isSecondPhoto(url), `judging shows a second photo (${url})`).toBe(true);
    expect(studied, "a studied picture is never shown again").not.toContain(url);
    await expectDrawn(top);
    judged.push(url);

    const seen = strategy === "truthful" && known.has(person(url));
    await page.getByRole("button", { name: seen ? /Seen before/ : /New face/ }).click();
    if (i < 23) await expect(top).not.toHaveAttribute("src", url);
  }

  expect(judged.filter((url) => known.has(person(url))), "all twelve studied people come back").toHaveLength(12);
  return { studied: [...known], judged: judged.map(person) };
}

test("the test: second photos, no leaks, correct score", async ({ page }) => {
  const problems = await slowFaces(page);
  await page.goto("/book/test");
  await page.getByRole("button", { name: "Begin" }).click();

  // The nine groups turn over together, and only once every picture is there.
  const tiles = page.locator(".home-tile");
  await expect(tiles).toHaveCount(9);
  await expect(page.locator(".home-tile .flip.is-open").first()).toBeVisible();
  await expect(page.locator(".home-tile .flip:not(.is-open)")).toHaveCount(0);
  await expectDrawn(page.locator(".home-tile img"));
  await expectNoSidewaysScroll(page);
  await tiles.first().click();

  await play(page, "truthful");

  await expect(page.getByText("Your first score · 24 of 24 right")).toBeVisible();
  expect((await blankFrames(page)).blank, "no frame without a face").toBe(0);
  await expectNoBrokenImages(page);
  await expectNoSidewaysScroll(page);

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("foh:progress:2") ?? "{}"));
  expect(saved.baseline.sets).toHaveLength(3);
  expect(saved.baseline.faceIds).toHaveLength(24);
  expect(saved.focus, "a training set is chosen").toBeTruthy();
  expect(problems).toEqual([]);
});

test("the test: missing every studied face scores 12 of 24", async ({ page }) => {
  const problems = await slowFaces(page);
  await page.goto("/book/test");
  await page.getByRole("button", { name: "Begin" }).click();
  await page.getByRole("button", { name: "None of these, or a real mix" }).click();

  await play(page, "always-new");

  await expect(page.getByText("Your first score · 12 of 24 right")).toBeVisible();
  expect(problems).toEqual([]);
});

test("the retest: same sets, people not tested before", async ({ page }) => {
  const problems = await slowFaces(page);
  await page.goto("/book/retest");
  await expect(page.getByRole("link", { name: "Take the first test" })).toBeVisible();

  await page.goto("/book/test");
  await page.getByRole("button", { name: "Begin" }).click();
  await page.locator(".home-tile").first().click();
  const first = await play(page, "truthful");
  await expect(page.getByText("Your first score · 24 of 24 right")).toBeVisible();

  await page.goto("/book/retest");
  await page.getByRole("button", { name: "Show me the first face" }).click();
  const second = await play(page, "truthful");
  await expect(page.getByText("24 of 24").first()).toBeVisible();

  const before = new Set(first.judged);
  expect(second.judged.filter((id) => before.has(id)), "nobody is tested twice").toEqual([]);
  const sets = (ids: string[]) => [...new Set(ids.map((id) => id.replace(/-(female|male)-.*$/, "")))].sort();
  expect(sets(second.judged)).toEqual(sets(first.judged));

  const saved = await page.evaluate(() => JSON.parse(localStorage.getItem("foh:progress:2") ?? "{}"));
  expect(saved.retest.sets).toHaveLength(3);
  expect(problems).toEqual([]);
});
