// Collezioni dei contenuti modificabili dall'editor (loader e schemi in src/collections/).
import { defineCollection } from 'astro:content';
import { aboutLoader, hoursLoader, legalLoader } from '@collections/loader';
import { aboutSchema, hoursSchema, legalSchema } from '@collections/schema';

export const collections = {
  about: defineCollection({ loader: aboutLoader, schema: aboutSchema }),
  hours: defineCollection({ loader: hoursLoader, schema: hoursSchema }),
  legal: defineCollection({ loader: legalLoader, schema: legalSchema }),
};
