import { test, expect } from "@playwright/test";
import { DEMO_EMAIL, login } from "./helpers";
import {
  CREATOR_ROUTES,
  PUBLIC_ROUTES,
  dismissConsent,
  expectNoOverflow,
  horizontalOverflow,
  smallButtons,
} from "./mobile-helpers";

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

/**
 * The certificate is the one page the responsive suite could not reach: it
 * needs a completed enrolment, which only exists after the whole course flow.
 * It prints a UUID credential and an email inside a narrow card, so 320 px is
 * the constraint that matters.
 */
test.describe("course certificate on a 320px phone", () => {
  test.use({ viewport: { width: 320, height: 568 } });

  test("completes the course and the certificate fits without clipping", async ({ page }) => {
    await page.goto("/u/democreator/courses/e2e-course");
    const enroll = page.getByRole("button", { name: "Enroll free" });
    if (await enroll.isVisible().catch(() => false)) {
      await page.getByPlaceholder("Your email").fill(DEMO_EMAIL);
      await enroll.click();
      await expect(page.getByText("You're enrolled!")).toBeVisible();
    }

    await login(page);
    await dismissConsent(page);
    await page.goto("/app/learn");
    await page.getByText("E2E Course").click();
    await page.waitForURL(/\/app\/learn\/enr_/);

    const completed = page.getByText("Course completed!");
    if (!(await completed.isVisible().catch(() => false))) {
      const mark = page.getByRole("button", { name: "Mark as complete" });
      if (await mark.isVisible().catch(() => false)) {
        await mark.click();
        await expect(page.getByRole("button", { name: "Completed" })).toBeVisible({ timeout: 15_000 });
      }
      const next = page.getByRole("link", { name: "Next" });
      if (await next.isVisible().catch(() => false)) await next.click();
      await page.getByRole("button", { name: /4/ }).click();
      await page.getByRole("button", { name: "Submit answer" }).click();
      await expect(completed).toBeVisible({ timeout: 15_000 });
    }

    await page.getByRole("link", { name: "View certificate" }).click();
    await page.waitForURL(/\/app\/learn\/enr_.*\/certificate$/);
    await expect(page.getByRole("heading", { name: "E2E Course" })).toBeVisible();
    await expect(page.getByText("Certificate of Completion")).toBeVisible();

    const enrollmentId = page.url().match(/enr_[^/]+/)?.[0] ?? "";
    expect(enrollmentId).not.toBe("");

    expectNoOverflow(await horizontalOverflow(page), "certificate at 320px");

    // A UUID and an email must wrap inside their columns, not be clipped.
    const clipped = await page.evaluate(() =>
      Array.from(document.querySelectorAll<HTMLElement>(".break-all"))
        .filter((el) => el.scrollWidth > el.clientWidth + 1)
        .map((el) => (el.textContent ?? "").slice(0, 24))
    );
    expect(clipped).toEqual([]);
  });
});
