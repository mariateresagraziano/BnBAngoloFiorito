// Camere. Candidate a diventare il modello "room" su DatoCMS.
import type { ImageMetadata } from 'astro';
import { langs, useTranslations, type Lang, type UiKey } from '../i18n/ui';
import { getSingleton } from '../lib/content';
import { formatTime } from '../lib/format';
import { imagesByPrefix } from './images';
import africa from '../assets/images/home/stanza_africa.jpg';
import oxford from '../assets/images/home/stanza_oxford.jpg';

type Localized = Record<Lang, string>;
type IconItem = { icon: string; text: Localized };

export interface Room {
  slug: string;
  name: Localized;
  /** Foto di copertina (card in home) */
  image: ImageMetadata;
  gallery: ImageMetadata[];
  description: Localized;
  /** Dati chiave mostrati come etichette sotto il nome (ospiti, letti) */
  facts: IconItem[];
  /** Caratteristiche brevi mostrate nella card in home */
  features: IconItem[];
  schedule: IconItem[];
  services: IconItem[];
}

const galleryFiles = import.meta.glob<{ default: ImageMetadata }>('../assets/images/camere/*.jpg', { eager: true });
const gallery = (prefix: string) => imagesByPrefix(galleryFiles, prefix);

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

export const rooms: Room[] = [
  {
    slug: 'africa',
    name: { it: 'Camera Africa', en: 'Africa Room' },
    image: africa,
    gallery: gallery('africa'),
    description: {
      it: "Una meravigliosa stanza in cui godersi l'atmosfera africana con mobili pregiati provenienti dal continente stesso.",
      en: 'A wonderful room where you can experience the distinct atmosphere of East Africa, with fine furniture from the continent itself.',
    },
    facts: [
      { icon: 'fa6-solid:user-group', text: { it: '3 adulti o 2 adulti + 2 bambini', en: '3 adults or 2 adults + 2 children' } },
      { icon: 'fa6-solid:bed', text: { it: '1 letto matrimoniale + 1 piazza e mezza', en: '1 double bed + 1 three-quarter bed' } },
    ],
    features: [
      {
        icon: 'fa6-solid:user',
        text: { it: 'Capienza: 3 adulti (oppure 2 adulti e 2 bambini)', en: 'Capacity: 3 adults (or 2 adults and 2 children)' },
      },
      bathroom,
      checkIn,
    ],
    schedule,
    services,
  },
  {
    slug: 'oxford',
    name: { it: 'Camera Oxford', en: 'Oxford Room' },
    image: oxford,
    gallery: gallery('oxford'),
    description: {
      it: 'Camera doppia in stile inglese. Una stanza piena di luce naturale e fornita di ogni comfort.',
      en: 'Double room furnished in the typical English style, full of natural light and equipped with every comfort.',
    },
    facts: [
      { icon: 'fa6-solid:user-group', text: { it: '2 adulti', en: '2 adults' } },
      { icon: 'fa6-solid:bed', text: { it: '1 letto matrimoniale', en: '1 double bed' } },
    ],
    features: [{ icon: 'fa6-solid:user', text: { it: 'Capienza: 2 adulti', en: 'Capacity: 2 adults' } }, bathroom, checkIn],
    schedule,
    services,
  },
];
