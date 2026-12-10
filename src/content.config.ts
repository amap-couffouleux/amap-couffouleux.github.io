import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
// import { colors, type Colors } from '~/lib/colors';

const contracts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/contracts' }),
  schema: z.object({
    title: z.string(),
    icon: z.string(),
    from: z.string(),
    enabled: z.boolean(),
    isOpened: z.boolean(),
    rythme: z.enum(['weekly', 'bimonthly', 'monthly', 'bimester', 'quarterly', 'yearly']),
    defaultNote: z.string().optional(),
    distributions: z.array(
      z.object({
        date: z.date(),
        note: z.string().optional(),
      })
    ),
    // color: z.custom<Colors>((v) => Object.keys(colors).includes(v as string)),
  }),
});

export const collections = {
  contracts,
};
