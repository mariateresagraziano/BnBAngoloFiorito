// Lettura delle collezioni con un solo elemento (schede uniche di DatoCMS, es. "Orari").
import { getEntry, type CollectionEntry } from 'astro:content';

type SingletonCollection = 'about' | 'homePage' | 'hours' | 'locationPage' | 'ratesPage' | 'roomsPage' | 'servicesPage';

export async function getSingleton<C extends SingletonCollection>(collection: C): Promise<CollectionEntry<C>['data']> {
  const entry = await getEntry(collection, 'singleton');
  if (!entry) throw new Error(`Contenuto mancante: ${collection}`);
  return entry.data;
}
