import { expect, test } from "@playwright/test";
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

test("find the person: six line-ups of second photos", async ({ page }) => {
  const problems = await slowFaces(page);
  await page.goto("/book/training");
  await page.locator(".drill-card").nth(1).getByRole("button").click();
  await page.getByRole("button", { name: "Start the drill" }).click();

  const sizes = [4, 4, 6, 6, 9, 9];
  for (const [round, size] of sizes.entries()) {
    const target = page.getByAltText("Person to find");
    await expect(target, `round ${round + 1} study face`).toBeVisible({ timeout: 20_000 });
    await expectDrawn(target);
    const studied = await src(target);
    expect(isSecondPhoto(studied)).toBe(false);

    await expect(page.getByRole("heading", { name: "Which one are they?" })).toBeVisible({ timeout: 20_000 });
    const options = page.locator(".lineup button");
    await expect(options).toHaveCount(size);
    await expect(page.locator(".lineup .flip.is-open")).toHaveCount(size);
    await expectDrawn(page.locator(".lineup img"));
    await expectNoSidewaysScroll(page);

    const urls = await page.locator(".lineup img").evaluateAll((list) => list.map((img) => img.getAttribute("src") ?? ""));
    expect(urls.every(isSecondPhoto), "the line-up shows second photos").toBe(true);
    expect(new Set(urls).size, "nobody is in the line-up twice").toBe(size);
    const match = urls.map(person).indexOf(person(studied));
    expect(urls.filter((url) => person(url) === person(studied)), "the person is there once").toHaveLength(1);

    await options.nth(match).click();
    await expect(page.getByRole("heading", { name: "That is them." })).toBeVisible();
    await expect(page.getByRole("heading", { name: "That is them." })).toBeHidden({ timeout: 20_000 });
  }

  await expect(page.getByText("Drill 2 done")).toBeVisible();
  await expect(page.locator(".stat-cards .n").first()).toContainText("6");
  await expectNoBrokenImages(page);
  expect(problems).toEqual([]);
});

test("learn their names: met with one photo, quizzed with the other", async ({ page }) => {
  const problems = await slowFaces(page);
  await page.goto("/book/training");
  await page.locator(".drill-card").first().getByRole("button").click();
  await page.getByRole("button", { name: "Meet the first person" }).click();
  await watchForBlanks(page);

  const names = new Map<string, string>(); // person -> name
  const top = page.locator(".deck img.top");
  const meeting = page.getByText("This is", { exact: true });
  const quiz = page.getByRole("heading", { name: "Who is this?" });
  const done = page.getByText("Drill 1 done");
  let asked = 0;

  for (let step = 0; step < 60; step++) {
    await expect(meeting.or(quiz).or(done)).toBeVisible({ timeout: 20_000 });
    if (await done.isVisible()) break;

    if (await meeting.isVisible()) {
      await expect(page.locator(".flip.is-open")).toHaveCount(1, { timeout: 20_000 });
      await expectDrawn(top);
      const url = await src(top);
      const name = (await page.locator("h1.display").textContent()) ?? "";
      expect(isSecondPhoto(url), "meeting shows the first photo").toBe(false);
      names.set(person(url), name.trim());
      await page.getByRole("button", { name: /Next person|Test me/ }).click();
      await expect(page.locator("h1.display", { hasText: name.trim() })).toBeHidden();
      continue;
    }

    await expectDrawn(top);
    const url = await src(top);
    expect(isSecondPhoto(url), "the quiz shows the second photo").toBe(true);
    const name = names.get(person(url));
    expect(name, `met ${person(url)} before being asked`).toBeTruthy();
    await page.locator(".name-grid").getByRole("button", { name: name!, exact: true }).click();
    await expect(page.getByRole("heading", { name: `Yes, ${name}.` })).toBeVisible();
    await expect(page.getByRole("heading", { name: `Yes, ${name}.` })).toBeHidden({ timeout: 20_000 });
    asked++;
  }

  await expect(done).toBeVisible();
  expect(names.size).toBe(6);
  expect(asked).toBe(20);
  await expect(page.locator(".big-score")).toContainText("20 of 20");
  expect((await blankFrames(page)).blank, "no frame without a face").toBe(0);
  await expectNoBrokenImages(page);
  await expectNoSidewaysScroll(page);
  expect(problems).toEqual([]);
});
