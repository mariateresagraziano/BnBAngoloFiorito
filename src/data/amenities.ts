// Servizi "In breve" (home e pagina Servizi): descrizioni da DatoCMS, icone e titoli qui.
import type { Lang } from '../i18n/ui';
import { getSingleton } from '../lib/content';

export interface Amenity {
  icon: string;
  title: Record<Lang, string>;
  text: Record<Lang, string>;
  /** Slug del blocco di approfondimento nella pagina Servizi (services.ts), se esiste */
  detail?: string;
}

const page = await getSingleton('servicesPage');

export const amenities: Amenity[] = [
  {
    icon: 'fa6-solid:mug-saucer',
    title: { it: 'Colazione', en: 'Breakfast' },
    text: page.amenityBreakfast,
  },
  {
    icon: 'fa6-solid:car',
    title: { it: 'Parcheggio', en: 'Car Parking' },
    detail: 'parcheggio',
    text: page.amenityParking,
  },
  {
    icon: 'fa6-solid:suitcase',
    title: { it: 'Deposito bagagli', en: 'Luggage storage' },
    text: page.amenityLuggage,
  },
  {
    icon: 'fa6-solid:paw',
    title: { it: 'Animali domestici', en: 'Pets' },
    text: page.amenityPets,
  },
  {
    icon: 'fa6-solid:bus',
    title: { it: 'Navetta', en: 'Shuttle' },
    detail: 'navetta',
    text: page.amenityShuttle,
  },
  {
    icon: 'fa6-solid:soap',
    title: { it: 'Pulizia', en: 'Cleaning' },
    text: page.amenityCleaning,
  },
  {
    icon: 'fa6-solid:wifi',
    title: { it: 'Wi-Fi', en: 'Wi-Fi' },
    text: page.amenityWifi,
  },
  {
    icon: 'fa6-solid:tv',
    title: { it: 'TV schermo piatto', en: 'Flat-screen TV' },
    text: page.amenityTv,
  },
  {
    icon: 'fa6-solid:bath',
    title: { it: 'Bagno in camera', en: 'Ensuite bathroom' },
    text: page.amenityBathroom,
  },
];
