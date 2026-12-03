import { expect, type Locator, type Page } from "@playwright/test";

/**
 * Prepares a page the way a reader on a poor connection sees it: every portrait
 * arrives late and at an uneven time. Returns the list of things that went wrong
 * in the background (failed requests, script errors), which each test checks.
 */
export async function slowFaces(page: Page): Promise<string[]> {
  const problems: string[] = [];
  page.on("pageerror", (error) => problems.push(`script error: ${error.message}`));
  page.on("response", (response) => {
    if (response.status() >= 400) problems.push(`${response.status()} ${response.url()}`);
  });
  await page.route("**/faces/**", async (route) => {
    await new Promise((done) => setTimeout(done, 60 + Math.random() * 240));
    await route.continue();
  });
  return problems;
}

/**
 * Watches the single-face picture on every animation frame. A frame counts as
 * blank when the picture is on show (its card is not face down) but the face
 * on top has not been drawn. Read the count with `blankFrames`.
 */
export async function watchForBlanks(page: Page) {
  await page.evaluate(() => {
    const w = window as unknown as { __blank: number; __frames: number };
    w.__blank = 0;
    w.__frames = 0;
    const tick = () => {
      const deck = document.querySelector(".deck");
      if (deck) {
        const card = deck.closest(".flip");
        if (!card || card.classList.contains("is-open")) {
          const top = deck.querySelector<HTMLImageElement>("img.top");
          w.__frames++;
          if (!top || !top.complete || top.naturalWidth === 0) w.__blank++;
        }
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}

export async function blankFrames(page: Page) {
  return page.evaluate(() => {
    const w = window as unknown as { __blank: number; __frames: number };
    return { blank: w.__blank, frames: w.__frames };
  });
}

/** The picture file a portrait is showing, such as "/faces/abc-2.webp". */
export async function src(image: Locator): Promise<string> {
  return (await image.getAttribute("src")) ?? "";
}

/** The person a picture file belongs to: the file name without "-2" and ".webp". */
export function person(url: string): string {
  return url.replace(/^.*\/faces\//, "").replace(/(-2)?\.webp$/, "");
}

export function isSecondPhoto(url: string): boolean {
  return url.endsWith("-2.webp");
}

/** Every picture the locator matches has finished loading and has real pixels. */
export async function expectDrawn(images: Locator) {
  const drawn = await images.evaluateAll((list) =>
    (list as HTMLImageElement[]).map((img) => img.complete && img.naturalWidth > 0)
  );
  expect(drawn.length).toBeGreaterThan(0);
  expect(drawn.every(Boolean), "every picture is drawn").toBe(true);
}

/** No picture anywhere on the page failed to load. */
export async function expectNoBrokenImages(page: Page) {
  const broken = await page.evaluate(() =>
    [...document.images].filter((img) => img.complete && img.naturalWidth === 0).map((img) => img.src)
  );
  expect(broken).toEqual([]);
}

/** Nothing is wider than the screen. */
export async function expectNoSidewaysScroll(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow, "page is not wider than the screen").toBeLessThanOrEqual(1);
}
