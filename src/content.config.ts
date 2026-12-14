// Collezioni dei contenuti modificabili dall'editor (loader e schemi in src/collections/).
import { defineCollection } from 'astro:content';
import { aboutLoader, hoursLoader, legalLoader, roomsLoader, roomsPageLoader } from '@collections/loader';
import { aboutSchema, hoursSchema, legalSchema, roomSchema, roomsPageSchema } from '@collections/schema';

export const collections = {
  about: defineCollection({ loader: aboutLoader, schema: aboutSchema }),
  hours: defineCollection({ loader: hoursLoader, schema: hoursSchema }),
  legal: defineCollection({ loader: legalLoader, schema: legalSchema }),
  rooms: defineCollection({ loader: roomsLoader, schema: roomSchema }),
  roomsPage: defineCollection({ loader: roomsPageLoader, schema: roomsPageSchema }),
};
