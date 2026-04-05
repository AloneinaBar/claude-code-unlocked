import { defineCollection, z } from 'astro:content';

const lessons = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    lesson: z.number(),
    section: z.number(),
    tier: z.enum(['free', 'paid', 'enterprise']),
    time: z.string(),
    description: z.string(),
    artifact: z.string().optional(),
  }),
});

export const collections = { lessons };
