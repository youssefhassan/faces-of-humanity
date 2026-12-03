import { expect, test } from "@playwright/test";
import { expectDrawn, expectNoBrokenImages, expectNoSidewaysScroll, slowFaces, src } from "./helpers";

test("the strip game: six rounds, the person is always among the strips", async ({ page }) => {
  const problems = await slowFaces(page);
  await page.goto("/book/look");
  await page.getByRole("button", { name: "Start, six rounds" }).click();

  for (let round = 0; round < 6; round++) {
    const target = page.getByAltText("Person to remember");
    await expect(target, `round ${round + 1} study face`).toBeVisible({ timeout: 20_000 });
    await expectDrawn(target);
    const studied = await src(target);
    await page.getByRole("button", { name: "I have them" }).click();

    await expect(page.getByRole("heading", { name: "Which one is the same person?" })).toBeVisible();
    await expect(page.locator(".strip .flip.is-open")).toHaveCount(4);
    await expectDrawn(page.locator(".strip img"));
    await expectNoSidewaysScroll(page);
    const urls = await page.locator(".strip img").evaluateAll((list) => list.map((img) => img.getAttribute("src") ?? ""));
    expect(urls.filter((url) => url === studied), "the person is there once").toHaveLength(1);

    await page.locator(".strip").nth(urls.indexOf(studied)).click();
    await expect(page.getByRole("heading", { name: "That is them." })).toBeVisible();
    await page.getByRole("button", { name: /Next person|See what you used/ }).click();
  }

  await expect(page.getByText("What you could use")).toBeVisible();
  await expect(page.locator(".stat-cards .n").nth(0)).toContainText("3 of 3");
  await expect(page.locator(".stat-cards .n").nth(1)).toContainText("3 of 3");
  await expectNoBrokenImages(page);
  expect(problems).toEqual([]);
});
