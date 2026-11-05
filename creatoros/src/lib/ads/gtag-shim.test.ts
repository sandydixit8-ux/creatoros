import { describe, expect, it } from "vitest";
import { installGtagShim, type GtagQueueWindow } from "./gtag-shim";

function queueOf(w: GtagQueueWindow) {
  return (w.dataLayer ?? []) as ArrayLike<unknown>[];
}

describe("gtag queue shim", () => {
  it("queues commands as Arguments objects, not Arrays", () => {
    // Regression: a rest-parameter Array is silently ignored by gtag.js, so
    // gtag.js loaded while GA4 and Google Ads sent nothing at all.
    const w: GtagQueueWindow = {};
    const gtag = installGtagShim(w);
    gtag("config", "G-TEST123");

    const entry = queueOf(w)[0];
    expect(Array.isArray(entry)).toBe(false);
    expect(entry.length).toBe(2);
    expect(entry[0]).toBe("config");
    expect(entry[1]).toBe("G-TEST123");
  });

  it("reuses an existing queue array", () => {
    const dataLayer: unknown[] = ["preexisting"];
    const w: GtagQueueWindow = { dataLayer };

    const gtag = installGtagShim(w);
    gtag("event", "probe");

    expect(w.dataLayer).toBe(dataLayer);
    expect(dataLayer).toHaveLength(2);
    expect(Array.isArray(dataLayer[1])).toBe(false);
  });

  it("keeps an existing gtag implementation", () => {
    const existing = (..._args: unknown[]) => {};
    const w: GtagQueueWindow = { dataLayer: [], gtag: existing };

    expect(installGtagShim(w)).toBe(existing);
    expect(w.gtag).toBe(existing);
  });
});
