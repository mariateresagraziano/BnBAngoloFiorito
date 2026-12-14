// Schemi delle collezioni: controllano i dati durante la build, che si ferma se qualcosa manca o è sbagliato.
import { z } from 'astro/zod';
import { isDocument, type Document } from 'datocms-structured-text-utils';

/** Orario nel formato "15:00" */
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);

/** Galleria di foto, con le dimensioni riportate al massimo chiesto a DatoCMS (2400 px) */
const photos = z
  .array(z.object({ url: z.url(), width: z.number().positive(), height: z.number().positive() }))
  .min(1)
  .transform((list) =>
    list.map(({ url, width, height }) => {
      const scale = Math.min(1, 2400 / Math.max(width, height));
      return { url, width: Math.round(width * scale), height: Math.round(height * scale) };
    }),
  );

export const aboutSchema = z.object({
  gardenPhotos: photos,
  bnbPhotos: photos,
  cityPhotos: photos,
  venuePhotos: photos,
});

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
