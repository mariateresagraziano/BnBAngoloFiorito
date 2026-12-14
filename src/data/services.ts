// Spazi descritti nella pagina Servizi: descrizioni da DatoCMS, foto e titoli qui.
import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/ui';
import { getSingleton } from '../lib/content';
import veranda from '../assets/images/servizi/veranda.jpg';
import parcheggio from '../assets/images/servizi/parcheggio.jpg';
import bnb from '../assets/images/servizi/bnb.jpg';
import navetta from '../assets/images/servizi/navetta.jpg';
import giardino from '../assets/images/servizi/giardino.jpg';

export interface Service {
  slug: string;
  image: ImageMetadata;
  title: Record<Lang, string>;
  text: Record<Lang, string>;
}

const page = await getSingleton('servicesPage');

export const services: Service[] = [
  {
    slug: 'veranda',
    image: veranda,
    title: { it: 'Veranda', en: 'Veranda' },
    text: page.spaceVeranda,
  },
  {
    slug: 'parcheggio',
    image: parcheggio,
    title: { it: 'Parcheggio Gratuito', en: 'Free Car Parking' },
    text: page.spaceParking,
  },
  {
    slug: 'ospitalita',
    image: bnb,
    title: { it: 'Ospitalità', en: 'Accommodation' },
    text: page.spaceHospitality,
  },
  {
    slug: 'navetta',
    image: navetta,
    title: { it: 'Navetta', en: 'Shuttle' },
    text: page.spaceShuttle,
  },
  {
    slug: 'giardino',
    image: giardino,
    title: { it: 'Giardino', en: 'Garden' },
    text: page.spaceGarden,
  },
];
