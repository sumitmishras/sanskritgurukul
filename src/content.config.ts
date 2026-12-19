import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const lekh = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/lekh' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(160),
    date: z.coerce.date(),
    lang: z.enum(['hi', 'en']),
    category: z.string(),
    translationKey: z.string().optional(),
  }),
});

export const collections = { lekh };
