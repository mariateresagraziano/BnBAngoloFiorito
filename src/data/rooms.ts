// Camere: descrizione, ospiti, letti e foto da DatoCMS; nomi, copertine, icone e servizi comuni restano qui.
import type { ImageMetadata } from 'astro';
import { getEntry } from 'astro:content';
import { langs, useTranslations, type Lang, type UiKey } from '../i18n/ui';
import { getSingleton } from '../lib/content';
import { formatTime } from '../lib/format';
import type { Photo } from '../lib/lightbox';
import africa from '../assets/images/home/stanza_africa.jpg';
import oxford from '../assets/images/home/stanza_oxford.jpg';

type Localized = Record<Lang, string>;
type IconItem = { icon: string; text: Localized };

export interface Room {
  slug: string;
  name: Localized;
  /** Foto di copertina (card in home) */
  image: ImageMetadata;
  gallery: Photo[];
  description: Localized;
  guests: Localized;
  beds: Localized;
  /** Dati chiave mostrati come etichette sotto il nome (ospiti, letti) */
  facts: IconItem[];
  /** Caratteristiche brevi mostrate nella card in home */
  features: IconItem[];
  schedule: IconItem[];
  services: IconItem[];
}

const bathroom: IconItem = {
  icon: 'fa6-solid:bath',
  text: { it: 'Bagno in camera: tutti i comfort inclusi', en: 'Private bathroom: all comfort included' },
};

const hours = await getSingleton('hours');

/** Frase del dizionario con gli orari di DatoCMS, in tutte le lingue */
const withHours = (key: UiKey, times: Record<string, string>) =>
  Object.fromEntries(
    langs.map((lang) => [
      lang,
      useTranslations(lang)(
        key,
        Object.fromEntries(Object.entries(times).map(([name, time]) => [name, formatTime(time, lang)])),
      ),
    ]),
  ) as Localized;

const withCapacity = (guests: Localized) =>
  Object.fromEntries(langs.map((lang) => [lang, useTranslations(lang)('room.capacity', { guests: guests[lang] })])) as Localized;

const checkInTimes = { from: hours.checkInFrom, to: hours.checkInTo };
const breakfastTimes = { from: hours.breakfastFrom, to: hours.breakfastTo };

const checkIn: IconItem = {
  icon: 'fa6-solid:door-open',
  text: withHours('hours.checkInShort', checkInTimes),
};

const schedule: IconItem[] = [
  { icon: 'fa6-solid:door-open', text: withHours('hours.checkIn', checkInTimes) },
  { icon: 'fa6-solid:door-closed', text: withHours('hours.checkOut', { time: hours.checkOutBy }) },
];

const services: IconItem[] = [
  { icon: 'fa6-solid:mug-saucer', text: withHours('hours.breakfast', breakfastTimes) },
  { icon: 'fa6-solid:bath', text: { it: 'Bagno in camera con tutti i comfort', en: 'Ensuite bathroom with all comforts' } },
  { icon: 'fa6-solid:soap', text: { it: 'Pulizia a giorni alterni o su richiesta', en: 'Cleaning every other day or on request' } },
  { icon: 'fa6-solid:wifi', text: { it: 'Wi-Fi', en: 'Wi-Fi' } },
  { icon: 'fa6-solid:ban-smoking', text: { it: 'No fumatori', en: 'No smoking' } },
  { icon: 'fa6-solid:snowflake', text: { it: 'Aria condizionata', en: 'Air conditioning' } },
];

/** Parte fissa di ogni camera; l'ordine è quello mostrato sul sito */
const roomBases: Pick<Room, 'slug' | 'name' | 'image'>[] = [
  { slug: 'africa', name: { it: 'Camera Africa', en: 'Africa Room' }, image: africa },
  { slug: 'oxford', name: { it: 'Camera Oxford', en: 'Oxford Room' }, image: oxford },
];

export const rooms: Room[] = await Promise.all(
  roomBases.map(async (base) => {
    const entry = await getEntry('rooms', base.slug);
    if (!entry) throw new Error(`DatoCMS: manca la camera "${base.slug}"`);
    const { description, guests, beds, photos } = entry.data;
    return {
      ...base,
      description,
      guests,
      beds,
      gallery: photos,
      facts: [
        { icon: 'fa6-solid:user-group', text: guests },
        { icon: 'fa6-solid:bed', text: beds },
      ],
      features: [{ icon: 'fa6-solid:user', text: withCapacity(guests) }, bathroom, checkIn],
      schedule,
      services,
    };
  }),
);
