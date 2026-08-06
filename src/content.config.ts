import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const writs = defineCollection({
  // Load Markdown and MDX files in the `src/content/blog/` directory.
  loader: glob({ base: "./src/inning/writs", pattern: "**/*.{md,mdx}" }),
  // Type-check frontmatter using a schema
  schema: ({ image }) =>
    z.object({
      draft: z.boolean().default(true),
      title: z.string(),
      about: z.string(),
      cover: z
        .object({
          src: image(),
          alt: z.string(),
          caption: z.optional(z.string()),
          credits: z.optional(z.string()),
          link: z.optional(z.string()),
        })
        .optional(),
      published: z.coerce.date(),
      updated: z.coerce.date().optional(),
      category: z.string().optional(),
    }),
});

export const collections = { writs };
