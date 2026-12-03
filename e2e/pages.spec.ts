import { expect, test } from "@playwright/test";
import { expectNoBrokenImages, expectNoSidewaysScroll, slowFaces } from "./helpers";

const pages = [
  "/",
  "/book/test",
  "/book/illusion",
  "/book/look",
  "/book/training",
  "/book/journey",
  "/book/retest",
  "/book/about",
  "/book/contribute",
];

for (const path of pages) {
  test(`${path} loads with every picture and fits the screen`, async ({ page }) => {
    const problems = await slowFaces(page);
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1").first()).toBeVisible();

    // Walk down the page so pictures that load on scroll are asked for too.
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) {
        window.scrollTo(0, y);
        await new Promise((done) => setTimeout(done, 80));
      }
    });
    await page.waitForLoadState("networkidle");

    await expectNoBrokenImages(page);
    await expectNoSidewaysScroll(page);
    expect(problems).toEqual([]);
  });
}
