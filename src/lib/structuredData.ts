// Dati strutturati per Google e gli assistenti AI (schema.org): struttura, camere e servizi.
// I testi sono gli stessi mostrati sul sito, così non c'è nulla da aggiornare due volte.
import { getImage } from 'astro:assets';
import type { ImageMetadata } from 'astro';
import { amenities } from '../data/amenities';
import { pricesOf, roomRates } from '../data/rates';
import { rooms } from '../data/rooms';
import { seo, shareImage, siteName } from '../data/seo';
import { site } from '../data/site';
import { localizePath, useTranslations, type Lang } from '../i18n/ui';
import { getSingleton } from './content';

/** Dati strutturati del B&B nella lingua della pagina; `origin` è l'indirizzo del sito (Astro.site) */
export async function bedAndBreakfast(lang: Lang, origin: URL) {
  const t = useTranslations(lang);
  const hours = await getSingleton('hours');
  const { amenityPets } = await getSingleton('servicesPage');
  const prices = roomRates.flatMap((rates) => pricesOf(rates.columns));
  const { facebook, airbnb, tripadvisor, booking } = site.social;

  const pageUrl = (path: string) => new URL(localizePath(path, lang), origin).href;
  const imageUrl = async (src: ImageMetadata) => new URL((await getImage({ src, width: 1200, format: 'jpg' })).src, origin).href;

  return {
    '@context': 'https://schema.org',
    '@type': 'BedAndBreakfast',
    '@id': new URL('/#bnb', origin).href,
    name: siteName,
    url: pageUrl('/'),
    description: seo.home.description[lang],
    image: await Promise.all([shareImage, ...rooms.map((room) => room.image)].map(imageUrl)),
    telephone: site.phone.replaceAll(' ', ''),
    email: site.email,
    address: { '@type': 'PostalAddress', ...site.postalAddress },
    geo: { '@type': 'GeoCoordinates', ...site.geo },
    hasMap: site.mapsUrl,
    priceRange: `€${Math.min(...prices)}–€${Math.max(...prices)}`,
    checkinTime: hours.checkInFrom,
    checkoutTime: hours.checkOutBy,
    petsAllowed: amenityPets[lang],
    amenityFeature: amenities
      .filter((amenity) => amenity.text !== amenityPets)
      .map((amenity) => ({
        '@type': 'LocationFeatureSpecification',
        name: amenity.title[lang],
        description: amenity.text[lang],
        value: true,
      })),
    numberOfRooms: rooms.length,
    containsPlace: await Promise.all(
      rooms.map(async (room) => ({
        '@type': 'HotelRoom',
        name: room.name[lang],
        url: `${pageUrl('/camere/')}#${room.slug}`,
        description: `${room.description[lang]} ${t('room.capacity', { guests: room.guests[lang] })}.`,
        image: await imageUrl(room.image),
        bed: room.beds[lang],
      })),
    ),
    sameAs: [facebook, airbnb, tripadvisor, booking],
  };
}
