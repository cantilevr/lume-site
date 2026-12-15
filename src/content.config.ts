import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

const legal = defineCollection({
  loader: glob({ pattern: "{pt,en}/*.md", base: "./src/content/legal" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    updated: z.date(),
  }),
});

export const collections = { legal };
