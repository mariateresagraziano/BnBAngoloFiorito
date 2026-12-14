// Schemi delle collezioni: controllano i dati durante la build, che si ferma se qualcosa manca o è sbagliato.
import { defaultLang, langs, type Lang } from '@i18n/config';
import { z } from 'astro/zod';
import { isDocument, type Document } from 'datocms-structured-text-utils';

/** Orario nel formato "15:00" */
const time = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/);

/** Testo tradotto → { it, en… }. Obbligatorio in italiano; le lingue mancanti mostrano l'italiano. */
const localizedText = z.array(z.object({ locale: z.string().nullable(), value: z.string().nullable() })).transform((list, ctx) => {
  const find = (lang: Lang) => list.find((item) => item.locale === lang)?.value?.trim();
  const fallback = find(defaultLang);
  if (!fallback) {
    ctx.addIssue({ code: 'custom', message: 'manca il testo in italiano' });
    return z.NEVER;
  }
  return Object.fromEntries(langs.map((lang) => [lang, find(lang) || fallback])) as Record<Lang, string>;
});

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

export const homePageSchema = z.object({
  slideBnb: localizedText,
  slideRooms: localizedText,
  slideLocation: localizedText,
  mottoText: localizedText,
  amenitiesIntro: localizedText,
});

export const aboutSchema = z.object({
  galleryIntro: localizedText,
  whereText: localizedText,
  gardenPhotos: photos,
  bnbPhotos: photos,
  cityPhotos: photos,
  venuePhotos: photos,
});

export const roomsPageSchema = z.object({
  intro: localizedText,
});

export const roomSchema = z.object({
  description: localizedText,
  guests: localizedText,
  beds: localizedText,
  photos,
});

/** Prezzo in euro */
const price = z.number().positive();

export const ratePeriodSchema = z.object({
  position: z.number(),
  period: localizedText,
  oxfordOne: price,
  oxfordTwo: price,
  africaTwo: price,
  africaThree: price,
});

export const minimumStaySchema = z.object({
  position: z.number(),
  period: localizedText,
  nights: z.number().int().positive(),
});

export const ratesPageSchema = z.object({
  updatedOn: z.iso.date(),
  italianBreakfast: price,
  continentalBreakfast: price,
  minimumStayText: localizedText,
  taxText: localizedText,
  depositText: localizedText,
  hoursText: localizedText,
  cancellationText: localizedText,
});

export const servicesPageSchema = z.object({
  amenityBreakfast: localizedText,
  amenityParking: localizedText,
  amenityLuggage: localizedText,
  amenityPets: localizedText,
  amenityShuttle: localizedText,
  amenityCleaning: localizedText,
  amenityWifi: localizedText,
  amenityTv: localizedText,
  amenityBathroom: localizedText,
  spaceVeranda: localizedText,
  spaceParking: localizedText,
  spaceHospitality: localizedText,
  spaceShuttle: localizedText,
  spaceGarden: localizedText,
});

export const locationPageSchema = z.object({
  placeBeaches: localizedText,
  placeRestaurants: localizedText,
  placeCastle: localizedText,
  placeRome: localizedText,
  placeThermalBaths: localizedText,
  placeNecropolis: localizedText,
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
