import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One Markdown file per article in src/content/articles/
const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // Any topic slug works. A new slug gets its own topic page automatically.
    topic: z.string(),
    kind: z.enum(['essay', 'guide', 'note']).default('essay'),
    pubDate: z.coerce.date(),
    // Set to true to hide an article from the live site while you work on it.
    draft: z.boolean().default(false),
    // Optional override, in minutes. Otherwise it is estimated from the word count.
    readingTime: z.number().optional(),
  }),
});

// One Markdown file per project in src/content/projects/
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    name: z.string(),
    description: z.string(),
    language: z.string(),
    category: z.string().default('Tools'),
    repo: z.string().url(),
    demo: z.string().url().optional(),
    // Lower numbers appear first.
    order: z.number().default(99),
  }),
});

export const collections = { articles, projects };
