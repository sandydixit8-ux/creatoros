// Legal translation shape. Each document mirrors the English page's
// sections exactly. **bold** markers are rendered as <strong> by the shared
// renderer so emphasis is preserved without storing JSX in catalogs.

export type LegalDocKey = "privacy" | "terms" | "refund-policy" | "cookie-policy";

export type LegalBlock = {
  heading?: string;
  paragraphs?: string[];
  list?: string[];
};

export type LegalDocTranslation = {
  title: string;
  intro: string[];
  sections: LegalBlock[];
};

export type LegalCatalog = Partial<Record<LegalDocKey, LegalDocTranslation>>;
