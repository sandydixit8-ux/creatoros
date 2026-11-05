import { test, expect } from "@playwright/test";
import { DatabaseSync } from "node:sqlite";
import { join } from "node:path";

/**
 * D-5: the Cookie Policy promises consent is asked for before any non-essential
 * measurement, and that it can be withdrawn at any time. These tests hold the
 * product to that wording.
 */

/**
 * Counts page views recorded by the server while rendering a public bio page.
 * These carry device='server' and never pass through /api/track, so they are
 * invisible to any assertion based on network requests.
 */
function serverSidePageViews(): number {
  const db = new DatabaseSync(join(process.cwd(), "data", "e2e.db"), { readOnly: true });
  const row = db
    .prepare("SELECT COUNT(*) AS n FROM analytics_events WHERE event_type = 'page_view' AND device = 'server'")
    .get() as { n: number };
  db.close();
  return row.n;
}

test.describe("cookie consent", () => {
  test("shows the banner on a first visit and stores the choice", async ({ page }) => {
    await page.goto("/");
    const banner = page.getByTestId("consent-banner");
    await expect(banner).toBeVisible();

    // Reject is offered as a first-class action, not buried behind a link.
    await expect(page.getByTestId("consent-reject")).toBeVisible();
    await expect(page.getByTestId("consent-accept")).toBeVisible();

    await page.getByTestId("consent-reject").click();
    await expect(banner).toBeHidden();

    const stored = await page.evaluate(() =>
      window.localStorage.getItem("creatoros_consent_v1")
    );
    expect(stored).not.toBeNull();
    expect(JSON.parse(stored as string)).toMatchObject({ essential: true, analytics: false });
  });

  test("does not show the banner again once a decision is recorded", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("consent-banner")).toBeVisible();
    await page.getByTestId("consent-accept").click();
    await expect(page.getByTestId("consent-banner")).toBeHidden();

    await page.goto("/pricing");
    await expect(page.getByTestId("consent-banner")).toHaveCount(0);
  });

  test("does not fire a tracking request before consent is given", async ({ page }) => {
    const tracks: string[] = [];
    page.on("request", (req) => {
      if (req.url().includes("/api/track")) tracks.push(req.url());
    });

    await page.goto("/");
    await expect(page.getByTestId("consent-banner")).toBeVisible();
    // Give any effect a chance to fire.
    await page.waitForTimeout(700);
    expect(tracks).toHaveLength(0);
  });

  test("loads the GTM container only after analytics consent", async ({ page }) => {
    test.skip(!process.env.E2E_GTM_ID, "set E2E_GTM_ID to exercise the GTM container");

    const gtmHits: string[] = [];
    // Stub Google's hosts so the suite never depends on the network, and record
    // every container fetch. gtag.js is a separate request on the same host.
    await page.route("https://www.googletagmanager.com/**", async (route) => {
      const url = route.request().url();
      if (url.includes("/gtm.js")) gtmHits.push(url);
      await route.fulfill({ status: 200, contentType: "application/javascript", body: "" });
    });

    await page.goto("/");
    await expect(page.getByTestId("consent-banner")).toBeVisible();
    await page.waitForTimeout(700);
    expect(gtmHits).toHaveLength(0);

    await page.getByTestId("consent-accept").click();
    await expect(page.getByTestId("consent-banner")).toBeHidden();
    await expect.poll(() => gtmHits.length).toBeGreaterThan(0);
    expect(gtmHits[0]).toContain(`id=${process.env.E2E_GTM_ID}`);
  });

  test("sends tracking once analytics is allowed through the real consent flow", async ({
    page,
  }) => {
    // Grant consent the way a visitor does, so the server actually mints the
    // signed receipt cookie. Faking localStorage alone would not be enough:
    // /api/track authorises from the receipt, not from storage.
    await page.goto("/");
    await page.getByTestId("consent-accept").click();
    await expect(page.getByTestId("consent-banner")).toBeHidden();

    const cookies = await page.context().cookies();
    const receipt = cookies.find((c) => c.name === "creatoros_consent");
    expect(receipt).toBeTruthy();
    expect(receipt?.httpOnly).toBe(true);

    const bodies: string[] = [];
    page.on("request", (req) => {
      if (req.url().includes("/api/track") && req.method() === "POST") {
        bodies.push(req.postData() ?? "");
      }
    });

    await page.goto("/u/democreator");
    await page.waitForTimeout(900);
    expect(bodies.length).toBeGreaterThan(0);
    // The request body carries no consent flag at all any more.
    expect(JSON.parse(bodies[0]).consent).toBeUndefined();
  });

  test("stopped sending tracking once consent is withdrawn", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("consent-accept").click();
    await expect(page.getByTestId("consent-banner")).toBeHidden();

    const bodies: string[] = [];
    page.on("request", (req) => {
      if (req.url().includes("/api/track") && req.method() === "POST") bodies.push("hit");
    });

    await page.goto("/cookie-policy");
    await page.getByTestId("policy-withdraw").click();
    await expect(page.getByTestId("consent-summary")).toContainText("not allowed");

    bodies.length = 0;
    await page.goto("/u/democreator");
    await page.waitForTimeout(900);
    expect(bodies).toHaveLength(0);
  });

  test("records no server-side page view while consent is undecided", async ({ page }) => {
    // The bio page logs a page view while it renders, before any script runs.
    // Gating the beacon alone left that path collecting without consent.
    const before = serverSidePageViews();

    await page.goto("/u/democreator");
    await expect(page.getByTestId("consent-banner")).toBeVisible();
    await page.waitForTimeout(700);

    expect(serverSidePageViews()).toBe(before);
  });

  test("records a server-side page view once analytics is allowed", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("consent-accept").click();
    await expect(page.getByTestId("consent-banner")).toBeHidden();

    const before = serverSidePageViews();
    await page.goto("/u/democreator");
    await page.waitForTimeout(900);

    expect(serverSidePageViews()).toBe(before + 1);
  });

  test("stops recording server-side page views after withdrawal", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("consent-accept").click();
    await expect(page.getByTestId("consent-banner")).toBeHidden();

    await page.goto("/cookie-policy");
    await page.getByTestId("policy-withdraw").click();
    await expect(page.getByTestId("consent-summary")).toContainText("not allowed");

    const before = serverSidePageViews();
    await page.goto("/u/democreator");
    await page.waitForTimeout(900);

    expect(serverSidePageViews()).toBe(before);
  });

  test("the cookie policy page lets a visitor withdraw consent", async ({ page }) => {
    await page.goto("/cookie-policy");
    const panel = page.getByTestId("consent-preferences");
    await expect(panel).toBeVisible();

    // No decision yet: only strictly necessary cookies are in use.
    await expect(page.getByTestId("consent-undecided")).toBeVisible();

    await page.getByTestId("policy-analytics-toggle").check();
    await expect(page.getByTestId("consent-summary")).toContainText("allowed");

    await page.getByTestId("policy-withdraw").click();
    await expect(page.getByTestId("consent-summary")).toContainText("not allowed");

    const stored = await page.evaluate(() =>
      JSON.parse(window.localStorage.getItem("creatoros_consent_v1") as string)
    );
    expect(stored.analytics).toBe(false);
    expect(stored.source).toBe("withdrawn");
  });

  test("a granular choice from the banner is saved", async ({ page }) => {
    await page.goto("/");
    await page.getByTestId("consent-manage").click();
    await page.getByTestId("consent-analytics-toggle").check();
    await page.getByTestId("consent-save").click();
    await expect(page.getByTestId("consent-banner")).toBeHidden();

    const stored = await page.evaluate(() =>
      JSON.parse(window.localStorage.getItem("creatoros_consent_v1") as string)
    );
    expect(stored.analytics).toBe(true);
    expect(stored.source).toBe("preferences");
  });
});