import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.string(),
    quickAnswer: z.array(z.string()).default([]),
    pros: z.array(z.string()).min(1),
    cons: z.array(z.string()).min(1),
    productTypes: z.array(z.object({ name: z.string(), specs: z.string() })).default([]),
    affiliateUrl: z.string().default('#'),
    ctaText: z.string().default('Check on Amazon'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
