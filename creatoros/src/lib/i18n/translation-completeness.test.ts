// Translation completeness gate: verifies en/es/fr dictionaries have the
// exact same key set, no empty values, and no English placeholder values on
// non-English locales for keys that were explicitly translated.

import { describe, it, expect } from "vitest";
import { messages as baseEn } from "@/lib/i18n/messages/en";
import { messages as baseEs } from "@/lib/i18n/messages/es";
import { messages as baseFr } from "@/lib/i18n/messages/fr";
import { landing as enLanding } from "@/lib/i18n/messages/landing-en";
import { landing as esLanding } from "@/lib/i18n/messages/landing-es";
import { landing as frLanding } from "@/lib/i18n/messages/landing-fr";
import { comparison as enComparison } from "@/lib/i18n/messages/comparison-en";
import { comparison as esComparison } from "@/lib/i18n/messages/comparison-es";
import { comparison as frComparison } from "@/lib/i18n/messages/comparison-fr";

// Merge all dictionary sources per locale.
const en = { ...baseEn, ...enLanding, ...enComparison };
const es = { ...baseEs, ...esLanding, ...esComparison };
const fr = { ...baseFr, ...frLanding, ...frComparison };

const enKeys = Object.keys(en).sort();
const esKeys = Object.keys(es).sort();
const frKeys = Object.keys(fr).sort();

describe("translation completeness gate", () => {
  it("has identical key sets across en/es/fr", () => {
    expect(esKeys).toEqual(enKeys);
    expect(frKeys).toEqual(enKeys);
  });

  it("has no empty translations", () => {
    for (const [key, value] of Object.entries(es)) expect(value.trim(), `es.${key}`).not.toBe("");
    for (const [key, value] of Object.entries(fr)) expect(value.trim(), `fr.${key}`).not.toBe("");
  });

  it("does not leave untranslated English placeholders in es/fr", () => {
    // A key whose es/fr value is byte-identical to en is a placeholder,
    // except for brand names / technical terms that are intentionally shared.
    // Brand/loan words that are spelled the same in all three languages.
    const allowedIdentical = new Set<string>(["nav.blog", "footer.contact", "cmp.creatorosCol", "link.no"]);
    for (const key of enKeys) {
      if (allowedIdentical.has(key)) continue;
      expect((es as Record<string, string>)[key], `es.${key} is English placeholder`).not.toBe(
        (en as Record<string, string>)[key]
      );
      expect((fr as Record<string, string>)[key], `fr.${key} is English placeholder`).not.toBe(
        (en as Record<string, string>)[key]
      );
    }
  });

  it("covers the wire keys used by components", () => {
    const required = [
      "nav.features", "nav.product", "nav.pricing", "nav.blog", "nav.faq",
      "cta.startFree", "cta.seePricing", "cta.signIn",
      "home.heroH1", "home.heroH1Sub", "home.heroSub",
      "pricing.h1", "pricing.sub", "pricing.note",
      "faq1q", "faq1a", "faq8q", "faq8a",
      "auth.regName", "auth.regCreate", "auth.loginWelcome", "auth.forgotSend",
      "auth.resetSet", "auth.verifyVerified",
      "legal.draft", "legal.lastUpdated",
    ];
    for (const key of required) {
      expect(en, `en.${key}`).toHaveProperty(key);
      expect(es, `es.${key}`).toHaveProperty(key);
      expect(fr, `fr.${key}`).toHaveProperty(key);
    }
  });
});
