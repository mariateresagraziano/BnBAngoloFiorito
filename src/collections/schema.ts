// Schemi delle collezioni: controllano i dati durante la build, che si ferma se qualcosa manca o è sbagliato.
import { z } from 'astro/zod';
import { isDocument, type Document } from 'datocms-structured-text-utils';

/** Orario nel formato "15:00" */
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);

export const hoursSchema = z.object({
  checkInFrom: time,
  checkInTo: time,
  checkOutBy: time,
  breakfastFrom: time,
  breakfastTo: time,
});

/** Testo lungo formattato (Structured Text), con almeno un blocco */
const structuredText = z.custom<Document>((value) => isDocument(value) && value.document.children.length > 0, 'testo mancante o non valido');

export const legalSchema = z.object({
  title: z.string().min(1),
  body: structuredText,
});
