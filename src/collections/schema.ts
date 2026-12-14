// Schemi delle collezioni: controllano i dati durante la build, che si ferma se qualcosa manca o è sbagliato.
import { z } from 'astro/zod';

/** Orario nel formato "15:00" */
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);

export const hoursSchema = z.object({
  checkInFrom: time,
  checkInTo: time,
  checkOutBy: time,
  breakfastFrom: time,
  breakfastTo: time,
});

export const legalSchema = z.object({
  title: z.string(),
});
