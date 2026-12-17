// i18n dictionary access.

import { LOCALES, type Locale } from "./locales";
import { messages as enMessages } from "./messages/en";
import { messages as esMessages } from "./messages/es";
import { messages as frMessages } from "./messages/fr";
import { landing as enLanding } from "./messages/landing-en";
import { landing as esLanding } from "./messages/landing-es";
import { landing as frLanding } from "./messages/landing-fr";
import { comparison as enComparison } from "./messages/comparison-en";
import { comparison as esComparison } from "./messages/comparison-es";
import { comparison as frComparison } from "./messages/comparison-fr";

type Dict = Record<string, string>;

const DICTS: Record<Locale, Dict> = {
  en: { ...enMessages, ...enLanding, ...enComparison },
  es: { ...esMessages, ...esLanding, ...esComparison },
  fr: { ...frMessages, ...frLanding, ...frComparison },
};

/** All locales (useful for tests). */
export const SUPPORTED_LOCALES: readonly Locale[] = LOCALES;

export function getMessages(locale: Locale): Dict {
  return DICTS[locale] ?? DICTS.en;
}

/** Translate a key for a locale. Falls back to English, then to the key. */
export function t(locale: Locale, key: string): string {
  const dict = getMessages(locale);
  if (key in dict) return dict[key];
  return t("en", key);
}
