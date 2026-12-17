// Completeness gate for booking + Etsy calculator UI strings.

import { describe, it, expect } from "vitest";
import { toolUi } from "@/lib/i18n/tools-ui";

describe("tools UI translation completeness", () => {
  const locales = ["en", "es", "fr"] as const;
  const enKeys = Object.keys(toolUi.en).sort();

  it("has identical key sets in en/es/fr", () => {
    for (const l of locales) {
      expect(Object.keys(toolUi[l]).sort(), `${l} keys`).toEqual(enKeys);
    }
  });

  it("has no empty values", () => {
    for (const l of locales) {
      for (const [key, value] of Object.entries(toolUi[l])) {
        expect(value.trim(), `${l}.${key}`).not.toBe("");
      }
    }
  });

  it("localizes all strings (no English placeholders in es/fr)", () => {
    const allowed = new Set<string>(["cta.startFree"]); // handled: translated, but guard below checks equality
    for (const key of enKeys) {
      if (allowed.has(key)) continue;
      expect((toolUi.es as Record<string, string>)[key], `es.${key}`).not.toBe(
        (toolUi.en as Record<string, string>)[key]
      );
      expect((toolUi.fr as Record<string, string>)[key], `fr.${key}`).not.toBe(
        (toolUi.en as Record<string, string>)[key]
      );
    }
    // Explicitly verify the CTA strings are translated.
    expect(toolUi.es["cta.startFree"]).not.toBe(toolUi.en["cta.startFree"]);
    expect(toolUi.fr["cta.startFree"]).not.toBe(toolUi.en["cta.startFree"]);
  });
});
