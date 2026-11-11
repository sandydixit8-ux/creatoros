import { expect } from "@playwright/test";
import type { Page } from "@playwright/test";

export const PUBLIC_ROUTES = [
  "/",
  "/pricing",
  "/auth/login",
  "/auth/register",
  "/etsy-fee-calculator",
  "/blog",
  // These three posts carry the contextual conversion card and are the pages
  // search actually lands on, so they get the same overflow/touch guard.
  "/blog/how-much-does-etsy-take-uk",
  "/blog/payhip-vs-gumroad-fees-uk",
  "/blog/how-to-sell-digital-products-us",
];

export const CREATOR_ROUTES = [
  "/u/democreator",
  "/u/democreator/book/strategy-call",
  "/u/democreator/courses/e2e-course",
];

/**
 * Reports content that genuinely breaks the mobile layout.
 *
 * Neither `documentElement.scrollWidth` nor `window.scrollX` is a usable signal
 * here: `overflow-x: clip` on the root stops touch panning but still allows
 * programmatic scrolling, and Chrome counts the contents of nested horizontal
 * scrollers in the root's scrollWidth. Instead this walks the rendered tree and
 * classifies every element that extends past the viewport:
 *
 * - contained by an `auto`/`scroll` ancestor -> fine, a swipe on that card reaches it;
 * - contained by an `hidden`/`clip` non-root ancestor -> the content is cut off, which is a bug;
 * - not contained at all -> the page itself is wider than the screen.
 */
export async function horizontalOverflow(page: Page) {
  return page.evaluate(() => {
    const vw = document.documentElement.clientWidth;
    const offenders: string[] = [];

    const describe = (el: HTMLElement) => {
      const id = `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ""}`;
      const cls = typeof el.className === "string" ? el.className.split(/\s+/).slice(0, 4).join(".") : "";
      return `${id}${cls ? `.${cls}` : ""} @ ${Math.round(el.getBoundingClientRect().right)}px: "${(el.textContent || "").trim().slice(0, 40)}"`;
    };

    document.querySelectorAll<HTMLElement>("body *").forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.right <= vw + 1) return;

      let parent = el.parentElement;
      while (parent && parent !== document.body && parent !== document.documentElement) {
        const overflowX = getComputedStyle(parent).overflowX;
        if (overflowX === "auto" || overflowX === "scroll") return; // reachable by swiping the card
        if (overflowX === "hidden" || overflowX === "clip") {
          // Decorative shapes are deliberately clipped and carry no text. Only
          // flag clipping that actually hides words a visitor needs.
          const text = (el.textContent || "").trim();
          if (text.length === 0 || el.closest('[aria-hidden="true"]')) return;
          offenders.push(`clipped by ${parent.tagName.toLowerCase()}: ${describe(el)}`);
          return;
        }
        parent = parent.parentElement;
      }

      offenders.push(`outside the page: ${describe(el)}`);
    });

    return { offenders: offenders.slice(0, 8), viewportWidth: vw };
  });
}

export function expectNoOverflow(m: { offenders: string[]; viewportWidth: number }, label: string) {
  expect(m.offenders, `${label} (viewport ${m.viewportWidth}px)`).toEqual([]);
}

/** Dismiss the cookie banner so it cannot sit on top of the control under test. */
export async function dismissConsent(page: Page) {
  const reject = page.getByRole("button", { name: "Reject analytics" });
  // The banner mounts after hydration, so an immediate isVisible() check can
  // miss it and leave the fixed section covering the next click.
  await reject.waitFor({ state: "visible", timeout: 3000 }).catch(() => {});
  if (!(await reject.isVisible().catch(() => false))) return;

  await reject.click();
  await expect(reject).toBeHidden();
  // save() persists asynchronously (POST, then localStorage). Navigating before
  // it lands drops the decision and the banner reappears on the next page.
  await page
    .waitForFunction(() => {
      try {
        return Boolean(window.localStorage.getItem("creatoros_consent_v1"));
      } catch {
        return false;
      }
    }, { timeout: 5000 })
    .catch(() => {});
}

/** Buttons and button-styled links a thumb has to hit; inline text links are exempt. */
export async function smallButtons(page: Page) {
  return page.evaluate(() => {
    const out: string[] = [];
    document
      .querySelectorAll<HTMLElement>("main button, main a.btn, main a.btn-secondary, main a.btn-primary")
      .forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return;
        if (rect.height >= 44 && rect.width >= 44) return;
        const label = (el.getAttribute("aria-label") || el.textContent || "button").trim().slice(0, 40);
        out.push(`${Math.round(rect.width)}x${Math.round(rect.height)} ${label}`);
      });
    return out;
  });
}

/**
 * Runs the same checks under a real device descriptor (touch, DPR, mobile UA).
 * Shared so the WebKit and Chromium runs cannot drift apart.
 *
 * `expectTouch` is false for the WebKit run: Playwright's WebKit build on
 * Windows reports `navigator.maxTouchPoints` as 0 even under a touch device
 * descriptor, so claiming touch there would be false. The user agent, viewport
 * and DPR do apply once a real document is loaded. Tap-specific behaviour is
 * covered by the Pixel 5 run.
 */
export async function assertDeviceLayout(
  page: Page,
  label: string,
  opts: { userAgent: string; expectTouch: boolean; expectedWidth: number }
) {
  // Assert after a real document has loaded: on about:blank, WebKit reports the
  // OS window size and scaling instead of the emulated device viewport.
  await page.goto("/");
  expect(await page.evaluate(() => navigator.userAgent)).toContain(opts.userAgent);
  const width = await page.evaluate(() => window.innerWidth);
  expect(Math.abs(width - opts.expectedWidth)).toBeLessThanOrEqual(1);
  expect(await page.evaluate(() => window.devicePixelRatio)).toBeGreaterThanOrEqual(2);
  if (opts.expectTouch) {
    expect(await page.evaluate(() => navigator.maxTouchPoints)).toBeGreaterThan(0);
  }

  for (const route of PUBLIC_ROUTES) {
    await page.goto(route);
    expectNoOverflow(await horizontalOverflow(page), `${route} on ${label}`);
    const small = await smallButtons(page);
    expect(small, `${route} on ${label} has targets below 44x44`).toEqual([]);
  }

  for (const route of CREATOR_ROUTES) {
    await page.goto(route);
    expectNoOverflow(await horizontalOverflow(page), `${route} on ${label}`);
  }

  // The fixed consent banner must be dismissable by tap and must stay dismissed.
  await page.goto("/");
  await dismissConsent(page);
  await page.reload();
  await expect(page.getByRole("button", { name: "Reject analytics" })).toBeHidden();
}
