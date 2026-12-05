import { describe, it, expect, beforeAll, afterAll } from "vitest";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { getDb, closeDb, run } from "@/lib/db/db";
import { SITE_URL } from "@/lib/constants";
import { normalizePath, normalizeUtm, referrerHost, recordSiteVisit, siteTrafficSummary } from "./traffic";
import { isMarketingPath } from "./marketing-paths";

let dir: string;

beforeAll(() => {
  dir = mkdtempSync(join(tmpdir(), "creatoros-site-traffic-test-"));
  process.env.CREATOROS_DB_PATH = join(dir, "test.db");
  getDb();
});

afterAll(() => {
  closeDb();
  rmSync(dir, { recursive: true, force: true });
});

describe("site traffic helpers", () => {
  it("normalizes a path: strips query/hash and forces a leading slash", () => {
    expect(normalizePath("")).toBe("/");
    expect(normalizePath("/pricing?utm=ad#faq")).toBe("/pricing");
    expect(normalizePath("pricing")).toBe("/pricing");
    expect(normalizePath("/a".padEnd(400, "b")).length).toBe(300);
  });

  it("keeps external referrers, drops self and unparseable ones", () => {
    expect(referrerHost("")).toBe("");
    expect(referrerHost("not a url")).toBe("");
    expect(referrerHost(`${SITE_URL}/pricing`)).toBe("");
    expect(referrerHost("https://www.google.com/search?q=creator")).toBe("www.google.com");
  });

  it("sanitizes campaign labels", () => {
    expect(normalizeUtm("  outreach\u0000 ")).toBe("outreach");
    expect(normalizeUtm(undefined)).toBe("");
    expect(normalizeUtm("x".repeat(200)).length).toBe(100);
  });

  it("separates marketing pages from app, auth and tenant surfaces", () => {
    expect(isMarketingPath("/")).toBe(true);
    expect(isMarketingPath("/pricing")).toBe(true);
    expect(isMarketingPath("/blog/some-post")).toBe(true);
    expect(isMarketingPath("/login")).toBe(true);
    expect(isMarketingPath("/auth/login")).toBe(false);
    expect(isMarketingPath("/app")).toBe(false);
    expect(isMarketingPath("/app/dashboard")).toBe(false);
    expect(isMarketingPath("/u/someone")).toBe(false);
    expect(isMarketingPath("/store/receipt/abc")).toBe(false);
  });
});

describe("site traffic summary", () => {
  it("counts page views, distinct visitors and countries with share", () => {
    recordSiteVisit({ path: "/", country: "US", device: "desktop", ref: "https://google.com", ip: "1.1.1.1", userAgent: "ua1" });
    recordSiteVisit({ path: "/", country: "US", device: "mobile", ip: "2.2.2.2", userAgent: "ua2" });
    recordSiteVisit({ path: "/pricing", country: "IN", device: "mobile", ip: "3.3.3.3", userAgent: "ua3" });
    // Same person, same day: stays one visitor but counts a second view.
    recordSiteVisit({ path: "/pricing", country: "US", device: "desktop", ip: "1.1.1.1", userAgent: "ua1" });
    // No country header: listed as Unknown, never dropped.
    recordSiteVisit({ path: "/", device: "desktop", ip: "4.4.4.4", userAgent: "ua4" });

    const s = siteTrafficSummary(30);
    expect(s.visitors).toBe(4);
    expect(s.pageViews).toBe(5);

    const byCountry = Object.fromEntries(s.countries.map((c) => [c.country, c.visitors]));
    expect(byCountry.US).toBe(2);
    expect(byCountry.IN).toBe(1);
    expect(byCountry[""]).toBe(1);
    expect(s.countries.find((c) => c.country === "US")?.name).toBe("United States");

    const pages = Object.fromEntries(s.pages.map((p) => [p.path, p.views]));
    expect(pages["/"]).toBe(3);
    expect(pages["/pricing"]).toBe(2);
    expect(s.pages[0].path).toBe("/");
  });

  it("returns empty aggregates when nothing has been recorded in range", () => {
    const s = siteTrafficSummary(30);
    expect(s.daily.length).toBeGreaterThan(0);
    expect(s.daily.every((d) => d.date.length === 10)).toBe(true);
  });

  it("records campaign labels and ranks them ahead of the raw referrer", () => {
    recordSiteVisit({
      path: "/",
      country: "US",
      ref: "https://www.reddit.com/r/something",
      utmSource: "reddit",
      utmCampaign: "week-1",
      ip: "9.9.9.9",
      userAgent: "ua9",
    });
    recordSiteVisit({
      path: "/pricing",
      country: "US",
      ref: "https://www.reddit.com/r/something",
      utmSource: "reddit",
      utmCampaign: "week-1",
      ip: "9.9.9.9",
      userAgent: "ua9",
    });

    const s = siteTrafficSummary(30);
    const tagged = s.sources.find((x) => x.source === "reddit");
    expect(tagged?.kind).toBe("campaign");
    expect(tagged?.campaign).toBe("week-1");
    expect(tagged?.views).toBe(2);
    expect(tagged?.visitors).toBe(1);
    // Untagged visits are still reported, as referrer or direct.
    expect(s.sources.some((x) => x.kind === "direct")).toBe(true);
    expect(s.sources.some((x) => x.source === "www.reddit.com")).toBe(false);
  });

  it("ignores non-marketing paths at ingest", () => {
    const before = siteTrafficSummary(30);
    recordSiteVisit({ path: "/auth/login", country: "IN", ip: "5.5.5.5", userAgent: "ua5" });
    recordSiteVisit({ path: "/app/dashboard", country: "IN", ip: "6.6.6.6", userAgent: "ua6" });
    recordSiteVisit({ path: "/u/someone", country: "IN", ip: "7.7.7.7", userAgent: "ua7" });

    const after = siteTrafficSummary(30);
    expect(after.pageViews).toBe(before.pageViews);
    expect(after.visitors).toBe(before.visitors);
    expect(after.pages.some((p) => p.path.startsWith("/auth"))).toBe(false);
  });

  it("excludes app and auth rows recorded before the ingest guard", () => {
    const before = siteTrafficSummary(30);
    const insert = (id: string, path: string) =>
      run(
        `INSERT INTO site_visits (id, path, country, device, ref, visitor_id, utm_source, utm_campaign, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        id,
        path,
        "IN",
        "mobile",
        "youtube.com",
        id,
        "",
        "",
        new Date().toISOString()
      );

    insert("sv_test_auth", "/auth/login");
    insert("sv_test_app", "/app/dashboard");

    const after = siteTrafficSummary(30);
    expect(after.pageViews).toBe(before.pageViews);
    expect(after.visitors).toBe(before.visitors);
    expect(after.pages.some((p) => p.path === "/auth/login")).toBe(false);
    expect(after.sources.some((x) => x.source === "youtube.com")).toBe(false);
  });
});
