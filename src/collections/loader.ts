// Loader delle collezioni: leggono i contenuti da DatoCMS (query in src/graphql/query/).
// Un contenuto mancante è un errore e ferma la build.
import { AboutQuery } from '@graphql/query/about';
import { HomePageQuery } from '@graphql/query/home';
import { HoursQuery } from '@graphql/query/hours';
import { LegalQuery } from '@graphql/query/legal';
import { LocationPageQuery } from '@graphql/query/location';
import { MinimumStaysQuery, RatePeriodsQuery, RatesPageQuery } from '@graphql/query/rates';
import { RoomsPageQuery, RoomsQuery } from '@graphql/query/rooms';
import { ServicesPageQuery } from '@graphql/query/services';
import { defaultLang, langs } from '@i18n/config';
import { datoQuery } from '@lib/datocms';

/** Scheda unica (es. "Orari"): collezione con un solo elemento, da leggere con getSingleton (src/lib/content.ts). */
function singleton<T extends object>(label: string, record: T | null) {
  if (!record) throw new Error(`DatoCMS: la scheda "${label}" è vuota o non pubblicata`);
  return [{ ...record, id: 'singleton' }];
}

export const homePageLoader = async () => {
  const { homePage } = await datoQuery(HomePageQuery);
  return singleton('Home', homePage);
};

export const aboutLoader = async () => {
  const { aboutPage } = await datoQuery(AboutQuery);
  return singleton('Chi siamo', aboutPage);
};

export const hoursLoader = async () => {
  const { openingHour } = await datoQuery(HoursQuery);
  return singleton('Orari', openingHour);
};

/** Regolamento e privacy: un elemento per pagina e lingua, es. "it/policy". Obbligatori solo in italiano. */
export const legalLoader = async () => {
  const entries = await Promise.all(
    langs.map(async (lang) => {
      const pages = await datoQuery(LegalQuery, { locale: lang });
      return Object.entries(pages).flatMap(([slug, page]) => {
        if (page?.title && page.body) return [{ id: `${lang}/${slug}`, title: page.title, body: page.body.value }];
        if (lang === defaultLang) throw new Error(`DatoCMS: manca il testo italiano della pagina "${slug}"`);
        return [];
      });
    }),
  );
  return entries.flat();
};

export const roomsPageLoader = async () => {
  const { roomPage } = await datoQuery(RoomsPageQuery);
  return singleton('Camere: introduzione', roomPage);
};

/** Un elemento per camera; l'id ("africa", "oxford") è quello usato in src/data/rooms.ts */
export const roomsLoader = async () => {
  const { allRooms } = await datoQuery(RoomsQuery);
  return allRooms.map(({ name, ...room }) => {
    if (!name) throw new Error('DatoCMS: una camera non ha il nome');
    return { ...room, id: name.toLowerCase() };
  });
};

export const ratePeriodsLoader = async () => (await datoQuery(RatePeriodsQuery)).allRatePeriods;

export const minimumStaysLoader = async () => (await datoQuery(MinimumStaysQuery)).allMinimumStays;

export const ratesPageLoader = async () => {
  const { ratePage } = await datoQuery(RatesPageQuery);
  return singleton('Tariffe: condizioni', ratePage);
};

export const servicesPageLoader = async () => {
  const { servicePage } = await datoQuery(ServicesPageQuery);
  return singleton('Servizi', servicePage);
};

export const locationPageLoader = async () => {
  const { locationPage } = await datoQuery(LocationPageQuery);
  return singleton('Nei dintorni', locationPage);
};
