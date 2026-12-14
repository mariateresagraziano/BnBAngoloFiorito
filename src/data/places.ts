// Luoghi della pagina "Nei dintorni": descrizioni da DatoCMS, foto, titoli e percorsi qui.
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';
import { getSingleton } from '../lib/content';
import spiagge from '../assets/images/location/spiagge.jpg';
import movida from '../assets/images/location/movida.jpg';
import castello from '../assets/images/location/castello.jpg';
import roma from '../assets/images/location/roma.jpg';
import ficoncella from '../assets/images/location/ficoncella.jpg';
import necropoli from '../assets/images/location/necropoli.jpg';

export interface Place {
  slug: string;
  image: ImageMetadata;
  title: Record<Lang, string>;
  text: Record<Lang, string>;
  /** Destinazione per il link "Come arrivare" (percorso dal B&B su Google Maps). Solo per luoghi specifici. */
  directions?: { destination: string; mode?: 'driving' | 'transit' };
}

const page = await getSingleton('locationPage');

export const places: Place[] = [
  {
    slug: 'spiagge',
    image: spiagge,
    title: { it: 'Le spiagge', en: 'Beaches' },
    text: page.placeBeaches,
  },
  {
    slug: 'ristoranti',
    image: movida,
    title: { it: 'Ristoranti e Locali', en: 'Restaurants and Bars' },
    text: page.placeRestaurants,
  },
  {
    slug: 'santa-severa',
    image: castello,
    title: { it: 'Il castello di Santa Severa', en: 'Castle of Santa Severa' },
    directions: { destination: 'Castello di Santa Severa' },
    text: page.placeCastle,
  },
  {
    slug: 'roma',
    image: roma,
    title: { it: 'Roma', en: 'Rome' },
    directions: { destination: 'Stazione Roma San Pietro', mode: 'transit' },
    text: page.placeRome,
  },
  {
    slug: 'ficoncella',
    image: ficoncella,
    title: { it: 'Terme della Ficoncella', en: 'Ficoncella Thermal Baths' },
    directions: { destination: 'Terme della Ficoncella, Civitavecchia' },
    text: page.placeThermalBaths,
  },
  {
    slug: 'necropoli',
    image: necropoli,
    title: { it: 'Necropoli', en: 'Necropolis' },
    text: page.placeNecropolis,
  },
];
