/**
 * Where the site's writing comes from. Everything is plain Markdown under content/:
 *
 *   content/posted/   published on /writing        (content/drafts/ and content/templates/ are never read)
 *   content/now/      diary entries on /now
 *
 * Files whose name starts with "_" are skipped, so you can park one in place.
 */
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { KIND_IDS } from "./lib/writing";

const list = z.array(z.string()).default([]);

const writing = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,markdown}", base: "./content/posted" }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      kind: z.enum(KIND_IDS),
      summary: z.string(),
      themes: list,
      keywords: list,
      cover: z
        .object({
          // An online image (a full https:// link) or a file next to the post, such as ./images/cover.jpg
          src: z.union([z.url(), image()]),
          alt: z.string(),
          caption: z.string().optional(),
        })
        .optional(),
      draft: z.boolean().default(false),
    }),
});

const shelfItem = z.object({ title: z.string(), href: z.string().optional() });

const now = defineCollection({
  loader: glob({ pattern: "**/[^_]*.{md,markdown}", base: "./content/now" }),
  schema: z.object({
    date: z.coerce.date(),
    place: z.string().optional(),
    // Lists shown under the entry, in the order written: reading, up next, listening, and so on.
    shelf: z.record(z.string(), z.array(shelfItem)).optional(),
  }),
});

export const collections = { writing, now };
