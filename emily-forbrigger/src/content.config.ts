import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Each markdown file in src/content/notes/ is one post on the Notes page.
// Files whose names start with an underscore are ignored.
const notes = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/notes' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
    draft: z.boolean().default(false), // draft: true keeps a post off the site
  }),
});

export const collections = { notes };
