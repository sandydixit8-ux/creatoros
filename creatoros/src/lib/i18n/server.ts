// Server-side t() for server components. Derives the locale from the
// x-cr-locale header set by proxy.ts (URL prefix, so /es and /fr render in
// their language on the first response) with the creatoros_locale cookie
// as a fallback for root-path pages. English is always the fallback.

import { cookies, headers } from "next/headers";
import { getMessages } from "./index";
import { isLocale, type Locale } from "./locales";

export async function getT(): Promise<(key: string) => string> {
  let locale: Locale = "en";
  try {
    const h = await headers();
    const fromHeader = h.get("x-cr-locale");
    if (fromHeader && isLocale(fromHeader)) {
      locale = fromHeader;
    } else {
      const store = await cookies();
      const value = store.get("creatoros_locale")?.value;
      if (value && isLocale(value)) locale = value;
    }
  } catch {
    // Outside a request scope (static generation) default to English.
  }
  const dict = getMessages(locale);
  return (key: string) => {
    if (key in dict) return dict[key];
    return getMessages("en")[key] ?? key;
  };
}
