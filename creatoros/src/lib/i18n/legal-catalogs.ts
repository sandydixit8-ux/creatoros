// Aggregates the four legal translation batches per locale.

import type { LegalCatalog } from "./legal-types";
import { legalEsA } from "./legal-es-a";
import { legalEsB } from "./legal-es-b";
import { legalFrA } from "./legal-fr-a";
import { legalFrB } from "./legal-fr-b";

export const LEGAL_CATALOGS: Record<"es" | "fr", LegalCatalog> = {
  es: { ...legalEsA, ...legalEsB },
  fr: { ...legalFrA, ...legalFrB },
};

export const LEGAL_TITLES = {
  es: {
    privacy: "Política de Privacidad",
    terms: "Términos y Condiciones",
    "refund-policy": "Política de Reembolso",
    "cookie-policy": "Política de Cookies",
  },
  fr: {
    privacy: "Politique de Confidentialité",
    terms: "Conditions Générales d'Utilisation",
    "refund-policy": "Politique de Remboursement",
    "cookie-policy": "Politique de Cookies",
  },
} as const;
