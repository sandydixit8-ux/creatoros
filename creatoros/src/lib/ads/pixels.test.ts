import { afterEach, describe, expect, it, vi } from "vitest";
import { adsConfig, adsEnabled, isGtmContainerId } from "./pixels";

afterEach(() => {
  vi.unstubAllEnvs();
});

describe("adsConfig", () => {
  it("maps NEXT_PUBLIC_GTM_ID to gtmId", () => {
    vi.stubEnv("NEXT_PUBLIC_GTM_ID", "GTM-KT5PZ93K");
    expect(adsConfig().gtmId).toBe("GTM-KT5PZ93K");
  });

  it("leaves gtmId undefined when the variable is blank", () => {
    vi.stubEnv("NEXT_PUBLIC_GTM_ID", "");
    expect(adsConfig().gtmId).toBeUndefined();
  });

  it("counts a GTM-only configuration as ads enabled", () => {
    vi.stubEnv("NEXT_PUBLIC_GTM_ID", "GTM-KT5PZ93K");
    vi.stubEnv("NEXT_PUBLIC_GOOGLE_ADS_ID", "");
    vi.stubEnv("NEXT_PUBLIC_GA_MEASUREMENT_ID", "");
    vi.stubEnv("NEXT_PUBLIC_META_PIXEL_ID", "");
    vi.stubEnv("NEXT_PUBLIC_CLARITY_PROJECT_ID", "");
    expect(adsEnabled()).toBe(true);
  });

  it("is not enabled when every id is blank", () => {
    for (const key of [
      "NEXT_PUBLIC_GTM_ID",
      "NEXT_PUBLIC_GOOGLE_ADS_ID",
      "NEXT_PUBLIC_GA_MEASUREMENT_ID",
      "NEXT_PUBLIC_META_PIXEL_ID",
      "NEXT_PUBLIC_CLARITY_PROJECT_ID",
    ]) {
      vi.stubEnv(key, "");
    }
    expect(adsEnabled()).toBe(false);
  });
});

describe("isGtmContainerId", () => {
  it("accepts a real container id", () => {
    expect(isGtmContainerId("GTM-KT5PZ93K")).toBe(true);
  });

  it("rejects anything that is not a container id", () => {
    // Guards against pasting a GA4 measurement id or a full script snippet.
    for (const value of [undefined, "", "G-YMD9TFJN9Q", "gtm-lowercase", "GTM-", "GTM-X<script>"]) {
      expect(isGtmContainerId(value)).toBe(false);
    }
  });
});
