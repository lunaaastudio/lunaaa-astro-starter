import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

/**
 * Blog posts.
 *
 * Each post is a Markdown file under src/content/blog. The file name becomes
 * the URL slug, and the frontmatter is validated by the schema below — a
 * malformed post fails the build instead of shipping a broken card.
 */
const blog = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    excerpt: z.string(),
    date: z.coerce.date(),
    /** Site-relative or absolute cover image. */
    coverImage: z.string().optional(),
    /** Unpublished posts stay out of the build. */
    published: z.boolean().default(true),
    /** Display date; derived from `date` when omitted. */
    dateLabel: z.string().optional(),
  }),
});

export const collections = { blog };