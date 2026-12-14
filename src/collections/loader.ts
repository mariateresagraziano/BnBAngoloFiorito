// Loader delle collezioni: leggono i contenuti da DatoCMS (query in src/graphql/query/).
// Un contenuto mancante è un errore e ferma la build.
import { HoursQuery } from '@graphql/query/hours';
import { datoQuery } from '@lib/datocms';

/** Scheda unica (es. "Orari"): collezione con un solo elemento, da leggere con getSingleton (src/lib/content.ts). */
function singleton<T extends object>(label: string, record: T | null) {
  if (!record) throw new Error(`DatoCMS: la scheda "${label}" è vuota o non pubblicata`);
  return [{ ...record, id: 'singleton' }];
}

export const hoursLoader = async () => {
  const { openingHour } = await datoQuery(HoursQuery);
  return singleton('Orari', openingHour);
};
