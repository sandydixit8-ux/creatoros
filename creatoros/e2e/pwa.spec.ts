import { test, expect } from "@playwright/test";

/**
 * The service worker is deliberately narrow: it caches the static /offline page
 * and nothing else. These tests prove both halves of that promise — that the
 * fallback works with no network, and that no app page or API response was
 * stored where a shared device could read it later.
 */
test.describe("offline support", () => {
  test("serves the offline page with no connection and caches nothing else", async ({ page, context }) => {
    await page.goto("/");
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller), null, {
      timeout: 30_000,
    });

    const cached = await page.evaluate(async () => {
      const names = await caches.keys();
      const name = names.find((n) => n.startsWith("creatoros-offline-")) ?? null;
      if (!name) return { name, paths: [] as string[] };
      const cache = await caches.open(name);
      const requests = await cache.keys();
      return { name, paths: requests.map((r) => new URL(r.url).pathname) };
    });

    expect(cached.name).not.toBeNull();
    expect(cached.paths).toContain("/offline");
    // No dashboard page, API response or balance may be stored.
    expect(cached.paths.filter((p) => p.startsWith("/app") || p.startsWith("/api"))).toEqual([]);
    expect(cached.paths.length).toBeLessThanOrEqual(3);

    await context.setOffline(true);
    try {
      await page.goto("/pricing").catch(() => {});
      await expect(page.getByRole("heading", { name: "You're offline" })).toBeVisible({
        timeout: 15_000,
      });
      await expect(page.getByRole("link", { name: "Try again" })).toBeVisible();
    } finally {
      await context.setOffline(false);
    }
  });

  test("the worker itself is served uncached as JavaScript", async ({ request }) => {
    const res = await request.get("/sw.js");
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toContain("javascript");
    expect(res.headers()["cache-control"]).toContain("no-store");
    expect(await res.text()).toContain("creatoros-offline-");
  });
});
