// English dictionary (default locale).

export const messages = {
  "nav.features": "Features",
  "nav.product": "Product",
  "nav.pricing": "Pricing",
  "nav.blog": "Blog",
  "nav.faq": "FAQ",
  "cta.startFree": "Start for Free",
  "cta.seePricing": "See Pricing",
  "cta.signIn": "Sign in",
  "common.startFree": "Start for Free",
  "common.seePricing": "See Pricing",
} as const;

export type Messages = typeof messages;
