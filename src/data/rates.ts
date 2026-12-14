// Listino: prezzi, periodi e soggiorno minimo da DatoCMS; le colonne (ospiti per camera) restano qui.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/config';

type Localized = Record<Lang, string>;
type RatePeriod = CollectionEntry<'ratePeriods'>['data'];

interface RateColumn {
  /** Campo del prezzo in DatoCMS */
  price: 'oxfordOne' | 'oxfordTwo' | 'africaTwo' | 'africaThree';
  guests: number;
  label: Localized;
  note?: Localized;
}

/** Nell'ordine scelto dall'editor. Una tabella vuota ferma la build. */
async function sorted<C extends 'ratePeriods' | 'minimumStays'>(collection: C) {
  const entries = (await getCollection(collection)) as CollectionEntry<C>[];
  if (!entries.length) throw new Error(`DatoCMS: nessun elemento in "${collection}"`);
  return entries.map((entry) => entry.data as CollectionEntry<C>['data']).sort((a, b) => a.position - b.position);
}

export const ratePeriods = await sorted('ratePeriods');
export const minimumStays = await sorted('minimumStays');

/** Colonne dei prezzi per camera; `room` è lo slug in rooms.ts */
export const roomRates: { room: string; columns: RateColumn[] }[] = [
  {
    room: 'oxford',
    columns: [
      { price: 'oxfordOne', guests: 1, label: { it: '1 ospite', en: '1 guest' } },
      { price: 'oxfordTwo', guests: 2, label: { it: '2 ospiti', en: '2 guests' } },
    ],
  },
  {
    room: 'africa',
    columns: [
      { price: 'africaTwo', guests: 2, label: { it: '2 ospiti', en: '2 guests' } },
      {
        price: 'africaThree',
        guests: 3,
        label: { it: '3 ospiti', en: '3 guests' },
        note: { it: 'oppure 2 adulti e 2 bambini', en: 'or 2 adults and 2 children' },
      },
    ],
  },
];

/** Tutti i prezzi a notte (€) di una camera, in ogni periodo */
export const pricesOf = (columns: RateColumn[]) =>
  ratePeriods.flatMap((period: RatePeriod) => columns.map((column) => period[column.price]));
