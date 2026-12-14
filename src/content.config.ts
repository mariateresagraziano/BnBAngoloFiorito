// Collezioni dei contenuti modificabili dall'editor (loader e schemi in src/collections/).
import { defineCollection } from 'astro:content';
import { hoursLoader, legalLoader } from '@collections/loader';
import { hoursSchema, legalSchema } from '@collections/schema';

export const collections = {
  hours: defineCollection({ loader: hoursLoader, schema: hoursSchema }),
  legal: defineCollection({ loader: legalLoader, schema: legalSchema }),
};
