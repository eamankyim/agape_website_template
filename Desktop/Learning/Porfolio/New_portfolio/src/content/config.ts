import { defineCollection, z } from 'astro:content';

const projectsCollection = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    role: z.string(),
    company: z.string(),
    year: z.number(),
    tags: z.array(z.string()),
    featured: z.boolean().default(false),
    thumbnail: z.string(),
    summary: z.string(),
    website: z.string().url().optional(),
    webApp: z.string().url().optional(),
    mobileApp: z.string().url().optional(),
    impact: z.object({
      metric: z.string().optional(),
      description: z.string().optional(),
    }).optional(),
    heroImage: z.string().optional(),
  }),
});

export const collections = {
  projects: projectsCollection,
};

