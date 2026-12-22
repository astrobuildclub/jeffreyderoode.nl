import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projectCollection = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
	schema: z.object({
		title: z.string(),
		duration: z.number(),
		director: z.string(),
		production: z.string(),
		release: z.number(),
		role: z.string(),
		description: z.string(),
		publishDate: z.coerce.date(),
		imgs: z.array(z.string()),
		img_alts: z.array(z.string()).optional(),
		type: z.string().optional(),
	}),
});

export const collections = {
	projects: projectCollection,
};
