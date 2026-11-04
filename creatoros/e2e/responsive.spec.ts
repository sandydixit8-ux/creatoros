import { test, expect } from "@playwright/test";
import { login } from "./helpers";

/**
 * Mobile-first regression guard.
 *
 * Every assertion here failed or was untested before the mobile pass: the
 * dashboard action row, the leads toolbar, the donut chart row, and the
 * marketing header all had content wider than a 320px content box. These tests
 * check the rendered document, not a class name, so a later redesign cannot
 * quietly bring the sideways scroll back.
 */
const VIEWPORTS = [
  { name: "iPhone SE", width: 375, height: 667 },
  { name: "iPhone 15", width: 393, height: 852 },
  { name: "Large phone", width: 430, height: 932 },
  { name: "Android phone", width: 360, height: 800 },
  { name: "Small phone", width: 320, height: 568 },
  { name: "iPad", width: 768, height: 1024 },
  { name: "Tablet landscape", width: 1024, height: 768 },
  { name: "Laptop", width: 1366, height: 768 },
  { name: "Desktop", width: 1920, height: 1080 },
];

const PUBLIC_ROUTES = ["/", "/pricing", "/auth/login", "/auth/register", "/etsy-fee-calculator", "/blog"];

const APP_ROUTES = [
  "/app",
  "/app/bio",
  "/app/templates",
  "/app/community",
  "/app/store",
  "/app/courses",
  "/app/learn",
  "/app/leads",
  "/app/email",
  "/app/booking",
  "/app/analytics",
  "/app/coach",
  "/app/billing",
  "/app/settings",
  "/app/admin",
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
 * - contained by an `auto`/`scroll` ancestor → fine, a swipe on that card reaches it;
 * - contained by an `hidden`/`clip` non-root ancestor → the content is cut off, which is a bug;
 * - not contained at all → the page itself is wider than the screen.
 */
async function horizontalOverflow(page: import("@playwright/test").Page) {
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

function expectNoOverflow(m: { offenders: string[]; viewportWidth: number }, label: string) {
  expect(m.offenders, `${label} (viewport ${m.viewportWidth}px)`).toEqual([]);
}

test.describe("public pages are fluid at every breakpoint", () => {
  for (const vp of VIEWPORTS) {
    test(`${vp.name} (${vp.width}px) has no page-level horizontal scroll`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const route of PUBLIC_ROUTES) {
        await page.goto(route);
        const m = await horizontalOverflow(page);
        expectNoOverflow(m, `${route} at ${vp.width}px`);
      }
    });
  }
});

/**
 * Creator storefronts are where a customer actually pays, so they get the same
 * overflow guard as the marketing site. Data comes from `scripts/seed.ts`.
 */
const CREATOR_ROUTES = [
  "/u/democreator",
  "/u/democreator/book/strategy-call",
  "/u/democreator/courses/e2e-course",
];

test.describe("public creator pages fit a phone", () => {
  for (const vp of VIEWPORTS.filter((v) => v.width < 1024)) {
    test(`${vp.name} (${vp.width}px) has no page-level horizontal scroll`, async ({ page }) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      for (const route of CREATOR_ROUTES) {
        await page.goto(route);
        const m = await horizontalOverflow(page);
        expectNoOverflow(m, `${route} at ${vp.width}px`);
      }
    });
  }
});

test.describe("signed-in dashboard on phones", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("bottom navigation exists, is reachable, and routes to a real page", async ({ page }) => {
    await login(page);

    const tabBar = page.getByRole("navigation", { name: "Primary" });
    await expect(tabBar).toBeVisible();
    await expect(tabBar.getByRole("link", { name: "Analytics" })).toBeVisible();

    // 44px minimum touch target.
    const box = await tabBar.getByRole("link", { name: "Store" }).boundingBox();
    expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);

    await tabBar.getByRole("link", { name: "Analytics" }).click();
    await expect(page).toHaveURL(/\/app\/analytics$/);
    await expect(page.getByRole("heading", { name: /Traffic & click analytics/i })).toBeVisible();
  });

  test("every dashboard route fits a 390px and a 320px screen", async ({ page }) => {
    await login(page);
    for (const width of [390, 320]) {
      await page.setViewportSize({ width, height: 844 });
      for (const route of APP_ROUTES) {
        await page.goto(route);
        await expect(page.locator("main")).toBeVisible();
        const m = await horizontalOverflow(page);
        expectNoOverflow(m, `${route} at ${width}px`);
      }
    }
  });

  test("analytics renders without hydration or console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(error.message));

    await login(page);
    await page.goto("/app/analytics");
    await expect(page.getByRole("heading", { name: /Traffic & click analytics/i })).toBeVisible();

    expect(errors.filter((e) => /hydrat|did not match|server rendered/i.test(e))).toEqual([]);
  });

  test("dashboard drawer traps focus and restores it on close", async ({ page }) => {
    await login(page);
    const trigger = page.getByRole("button", { name: "Open menu" });
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "Dashboard menu" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link", { name: /CreatorOS/i })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });
});

/**
 * The routes above are list pages. These are the editors behind them, which is
 * where fixed-width rows and icon-only buttons survive longest, and where a
 * 320px screen is the real constraint.
 */
test.describe("dashboard editors on a 320px phone", () => {
  test.use({ viewport: { width: 320, height: 568 } });

  test("tabs, create forms and block editors stay inside the screen", async ({ page }) => {
    await login(page);
    await dismissConsent(page);

    await page.goto("/app/email");
    await expect(page.getByRole("button", { name: "Lists" })).toBeVisible();
    expectNoOverflow(await horizontalOverflow(page), "/app/email campaigns tab");

    await page.getByRole("button", { name: "Lists" }).click();
    await expect(page.getByPlaceholder("New list name")).toBeVisible();
    expectNoOverflow(await horizontalOverflow(page), "/app/email lists tab");

    await page.getByRole("button", { name: "Templates" }).click();
    await page.getByRole("button", { name: "New template" }).click();
    await expect(page.getByLabel("Name")).toBeVisible();
    expectNoOverflow(await horizontalOverflow(page), "/app/email new template");

    await page.goto("/app/store");
    await page.getByRole("button", { name: "New product" }).click();
    await expect(page.getByLabel("Name")).toBeVisible();
    expectNoOverflow(await horizontalOverflow(page), "/app/store new product");

    await page.goto("/app/booking");
    await page.getByRole("button", { name: "New service" }).click();
    await expect(page.getByLabel("Name")).toBeVisible();
    expectNoOverflow(await horizontalOverflow(page), "/app/booking new service");

    await page.goto("/app/bio");
    await page.getByRole("link", { name: "Edit" }).first().click();
    await page.waitForURL(/\/app\/bio\/[^/]+$/);
    await expect(page.getByRole("heading", { name: "Edit bio page" })).toBeVisible();
    expectNoOverflow(await horizontalOverflow(page), "bio editor");

    await page.goto("/app/courses");
    await page.locator('a[href^="/app/courses/"]').first().click();
    await page.waitForURL(/\/app\/courses\/[^/]+$/);
    await expect(page.getByRole("heading", { name: "Curriculum" })).toBeVisible();
    await page.getByRole("button", { name: "+ Lesson" }).first().click();
    expectNoOverflow(await horizontalOverflow(page), "course builder");
  });

  test("store and bio editor actions are at least 44x44 on touch", async ({ page }) => {
    await login(page);
    await dismissConsent(page);

    await page.goto("/app/store");
    const storeSmall = await smallButtons(page);
    expect(storeSmall, "store actions below 44px").toEqual([]);

    await page.goto("/app/bio");
    await page.getByRole("link", { name: "Edit" }).first().click();
    await page.waitForURL(/\/app\/bio\/[^/]+$/);
    const bioSmall = await smallButtons(page);
    expect(bioSmall, "bio editor actions below 44px").toEqual([]);
  });

  test("every dashboard route has 44px touch targets at 320px", async ({ page }) => {
    await login(page);
    await dismissConsent(page);
    for (const route of APP_ROUTES) {
      await page.goto(route);
      await expect(page.locator("main")).toBeVisible();
      const small = await smallButtons(page);
      expect(small, `${route} has targets below 44x44`).toEqual([]);
    }
  });
});

/** Dismiss the cookie banner so it cannot sit on top of the control under test. */
async function dismissConsent(page: import("@playwright/test").Page) {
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
async function smallButtons(page: import("@playwright/test").Page) {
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
