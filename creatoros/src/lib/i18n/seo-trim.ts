// SERP-safe metadata trimming. Google typically truncates titles around 60
// characters and descriptions around 155; keep the full versions in OG/Twitter
// where the limits are higher. Trimming happens on a word boundary so titles
// never end mid-word.

const SUFFIX = " | CreatorOS";

function normalize(text: string): string {
  return text.replace(/\s+/g, " ").trim();
}

export function clipText(text: string, max: number): string {
  const clean = normalize(text);
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const base = lastSpace > max * 0.6 ? cut.slice(0, lastSpace) : cut;
  return `${base.replace(/[\s,;:—–-]+$/, "")}…`;
}

/** Title budget accounts for the ` | CreatorOS` suffix added by RootLayout. */
export function seoTitle(title: string): string {
  const clean = normalize(title);
  return clean.length <= 60 - SUFFIX.length
    ? clean
    : clipText(clean, 60 - SUFFIX.length);
}

export function seoDescription(description: string): string {
  return clipText(description, 155);
}
