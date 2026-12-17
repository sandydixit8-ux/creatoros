import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LocalizedLegalPage } from "@/components/legal/localized-legal-page";
import { LEGAL_CATALOGS, LEGAL_TITLES } from "@/lib/i18n/legal-catalogs";
import type { LegalDocKey } from "@/lib/i18n/legal-types";

const locale = "es" as const;
const docKey: LegalDocKey = "cookie-policy";

export const metadata: Metadata = {
  title: LEGAL_TITLES[locale][docKey],
  description: "es".toUpperCase() === "ES" ? "Borrador pendiente de revisión legal. La versión en inglés es la única autorizada." : "Brouillon en attente de révision juridique. La version anglaise reste la seule version faisant foi.",
  robots: { index: false, follow: true },
};

export default function LocalizedLegalRoute() {
  const doc = LEGAL_CATALOGS[locale][docKey];
  if (!doc) notFound();
  return <LocalizedLegalPage locale={locale} docKey={docKey} doc={doc} />;
}