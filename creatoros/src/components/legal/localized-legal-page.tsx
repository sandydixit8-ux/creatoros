// Shared renderer for localized legal pages. English remains authoritative;
// these pages are always marked PENDING LEGAL REVIEW until counsel approval.

import Link from "next/link";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { LEGAL_INFO } from "@/components/legal/legal-info";
import type { Locale } from "@/lib/i18n/locales";
import type { LegalDocKey, LegalDocTranslation } from "@/lib/i18n/legal-types";

const NOTICE: Record<"es" | "fr", { draft: string; explanation: string; updated: string; back: string }> = {
  es: {
    draft: "BORRADOR — PENDIENTE DE REVISIÓN LEGAL",
    explanation:
      "Esta es una traducción de trabajo pendiente de revisión por abogado cualificado. La versión en inglés es la única autorizada hasta su aprobación. El contenido puede cambiar.",
    updated: "Última actualización",
    back: "Volver al inicio",
  },
  fr: {
    draft: "BROUILLON — EN ATTENTE DE REVISION JURIDIQUE",
    explanation:
      "Ceci est une traduction de travail en attente de révision par un juriste qualifié. La version anglaise reste la seule version faisant foi jusqu'à son approbation. Le contenu peut changer.",
    updated: "Dernière mise à jour",
    back: "Retour à l'accueil",
  },
};

/** Render **bold** markers as <strong> without storing JSX in catalogs. */
function withBold(text: string) {
  const parts = text.split("**");
  return parts.map((part, i) => (i % 2 === 1 ? <strong key={i}>{part}</strong> : <span key={i}>{part}</span>));
}

export function LocalizedLegalPage({
  locale,
  docKey,
  doc,
}: {
  locale: "es" | "fr";
  docKey: LegalDocKey;
  doc: LegalDocTranslation;
}) {
  const notice = NOTICE[locale];
  return (
    <div className="min-h-screen bg-navy-50/50">
      <SiteHeader nav={[]} />
      <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <div className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          <p className="font-semibold">{notice.draft}</p>
          <p className="mt-1 leading-relaxed">{notice.explanation}</p>
        </div>
        <article className="mt-10">
          <h1 className="text-3xl font-bold tracking-tight text-navy-950">{doc.title}</h1>
          <p className="mt-2 text-sm text-navy-500">
            {notice.updated}: {LEGAL_INFO.effectiveDate}
          </p>
          {doc.intro.map((p, i) => (
            <p key={`intro-${i}`} className="mt-6 leading-relaxed text-navy-800">
              {withBold(p)}
            </p>
          ))}
          <div className="mt-10 space-y-8">
            {doc.sections.map((section, i) => (
              <section key={`${docKey}-${i}`}>
                {section.heading && (
                  <h2 className="text-lg font-semibold text-navy-950">
                    {withBold(section.heading)}
                  </h2>
                )}
                {(section.paragraphs ?? []).map((p, j) => (
                  <p key={j} className="mt-2 leading-relaxed text-navy-800">
                    {withBold(p)}
                  </p>
                ))}
                {section.list && (
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-navy-800">
                    {section.list.map((item, j) => (
                      <li key={j}>{withBold(item)}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>
        </article>
        <p className="mt-10 text-sm">
          <Link href={`/${locale}`} className="font-medium text-brand-600 hover:text-brand-700">
            {notice.back}
          </Link>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
