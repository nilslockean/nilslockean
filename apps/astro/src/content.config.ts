import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const date = z.string().refine((value) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  if (year < 1 || month < 1 || month > 12 || day < 1) return false;
  const days = [
    31,
    year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0) ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];
  return day <= days[month - 1];
}, "Expected a valid calendar date in YYYY-MM-DD format");

const pages = defineCollection({
  loader: glob({ base: "../../packages/content/pages", pattern: "**/*.md" }),
  schema: z.object({ title: z.string() }),
});
const organisations = defineCollection({
  loader: glob({ base: "../../packages/content/organisations", pattern: "**/*.md" }),
  schema: z.object({
    name: z.string(),
    url: z.url().optional(),
  }),
});
const work = defineCollection({
  loader: glob({ base: "../../packages/content/work", pattern: "**/*.md" }),
  schema: z.object({
    title: z.string(),
    date,
    description: z.string(),
    organisation: z.string().optional(),
    technologies: z.array(z.string()).optional(),
    relatedWriting: z.array(z.string()).optional(),
  }),
});
const writing = defineCollection({
  loader: glob({ base: "../../packages/content/writing", pattern: "**/*.md" }),
  schema: z.object({ title: z.string(), date, description: z.string().optional() }),
});

export const collections = { pages, organisations, work, writing };
