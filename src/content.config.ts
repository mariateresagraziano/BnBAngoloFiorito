// Collezioni dei contenuti modificabili dall'editor (loader e schemi in src/collections/).
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { hoursLoader } from '@collections/loader';
import { hoursSchema, legalSchema } from '@collections/schema';

export const collections = {
  hours: defineCollection({ loader: hoursLoader, schema: hoursSchema }),
  // Testi lunghi (regolamento, privacy): un file Markdown per lingua, es. it/regolamento.md
  legal: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/legal' }), schema: legalSchema }),
};
