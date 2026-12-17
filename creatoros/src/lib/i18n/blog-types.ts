// Localized blog translation shape. Each catalog entry mirrors the English
// BlogPost structure exactly (same number of sections/paragraphs/bullets).
// Internal `href` values are kept from the English source; the renderer adds
// the locale prefix for blog links whose target is fully translated.

export type BlogTranslatedLink = { label: string; href: string };

export type BlogTranslatedCta = {
  heading: string;
  body: string;
  label: string;
  href: string;
  note?: string;
};

export type BlogTranslatedSection = {
  heading?: string;
  paragraphs: string[];
  bullets?: string[];
  links?: BlogTranslatedLink[];
  cta?: BlogTranslatedCta;
};

export type BlogTranslation = {
  title: string;
  description: string;
  tag: string;
  sections: BlogTranslatedSection[];
};

export type BlogCatalog = Record<string, BlogTranslation>;
