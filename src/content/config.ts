import { defineCollection, z } from 'astro:content';

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    category: z.string(),
    pros: z.array(z.string()).min(1),
    cons: z.array(z.string()).min(1),
    affiliateUrl: z.string().default('#'),
    ctaText: z.string().default('Xem giá tốt nhất'),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { blog };
