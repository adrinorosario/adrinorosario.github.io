/**
 * The kinds of writing the site knows about. To add one, add a line here and a
 * template in content/templates/.
 */
export const KINDS = {
  "research-note": { label: "Research note", plural: "Research notes" },
  blog: { label: "Blog post", plural: "Blog" },
  article: { label: "Article", plural: "Articles" },
  essay: { label: "Essay", plural: "Essays" },
} as const;

export type Kind = keyof typeof KINDS;
export const KIND_IDS = Object.keys(KINDS) as [Kind, ...Kind[]];

/** "26 November 2026" */
export const longDate = (d: Date) =>
  d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** "Friday, 20 November 2026" */
export const diaryDate = (d: Date) =>
  d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

/** Machine-readable date for <time datetime>. */
export const isoDate = (d: Date) => d.toISOString().slice(0, 10);

export const readingMinutes = (body = "") => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200));
