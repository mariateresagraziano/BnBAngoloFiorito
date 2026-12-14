// Collezioni dei contenuti modificabili dall'editor (loader e schemi in src/collections/).
import { defineCollection } from 'astro:content';
import * as loader from '@collections/loader';
import * as schema from '@collections/schema';

export const collections = {
  about: defineCollection({ loader: loader.aboutLoader, schema: schema.aboutSchema }),
  homePage: defineCollection({ loader: loader.homePageLoader, schema: schema.homePageSchema }),
  hours: defineCollection({ loader: loader.hoursLoader, schema: schema.hoursSchema }),
  legal: defineCollection({ loader: loader.legalLoader, schema: schema.legalSchema }),
  locationPage: defineCollection({ loader: loader.locationPageLoader, schema: schema.locationPageSchema }),
  minimumStays: defineCollection({ loader: loader.minimumStaysLoader, schema: schema.minimumStaySchema }),
  ratePeriods: defineCollection({ loader: loader.ratePeriodsLoader, schema: schema.ratePeriodSchema }),
  ratesPage: defineCollection({ loader: loader.ratesPageLoader, schema: schema.ratesPageSchema }),
  rooms: defineCollection({ loader: loader.roomsLoader, schema: schema.roomSchema }),
  roomsPage: defineCollection({ loader: loader.roomsPageLoader, schema: schema.roomsPageSchema }),
  servicesPage: defineCollection({ loader: loader.servicesPageLoader, schema: schema.servicesPageSchema }),
};
