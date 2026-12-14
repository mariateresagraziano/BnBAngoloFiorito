// Funzioni per le lingue e menu. I testi sono nei dizionari it.ts, en.ts…
import { defaultLang, languages, langs, type Lang } from './config';
import { it, type Dictionary, type UiKey } from './it';
import { en } from './en';

export { defaultLang, langs, type Lang, type UiKey };

const dictionaries: Record<Lang, Dictionary> = { it, en };

/** Testo nella lingua richiesta; `params` riempie i segnaposto, es. t('rates.nights', { n: 2 }). */
export function useTranslations(lang: Lang) {
  return (key: UiKey, params: Record<string, string | number> = {}) =>
    Object.entries(params).reduce<string>(
      (text, [name, value]) => text.replaceAll(`{${name}}`, String(value)),
      dictionaries[lang][key],
    );
}

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/');
  return first in languages ? (first as Lang) : defaultLang;
}

/**
 * getStaticPaths delle pagine in src/pages/[...lang]/: una versione per lingua.
 * L'italiano non ha prefisso (`lang` undefined nell'URL), le altre lingue sì: /camere, /en/camere.
 */
export function langPaths() {
  return langs.map((lang) => ({ params: { lang: lang === defaultLang ? undefined : lang }, props: { lang } }));
}

/** Percorso localizzato: /camere per l'italiano, /en/camere per l'inglese. */
export function localizePath(path: string, lang: Lang) {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return lang === defaultLang ? clean : `/${lang}${clean === '/' ? '/' : clean}`;
}

/** Stesso percorso della pagina corrente nell'altra lingua. */
export function switchLangPath(url: URL, target: Lang) {
  const current = getLangFromUrl(url);
  const path = current === defaultLang ? url.pathname : url.pathname.replace(`/${current}`, '') || '/';
  return localizePath(path, target);
}

// Menu principale. "Prenota" non è qui: è il bottone in evidenza nell'header.
// Home solo nel menu mobile (su desktop si torna alla home dal logo).
export const nav: NavItem[] = [
  { key: 'nav.home', href: '/', mobileOnly: true },
  { key: 'nav.about', href: '/chi-siamo' },
  { key: 'nav.rooms', href: '/camere' },
  { key: 'nav.rates', href: '/tariffe' },
  { key: 'nav.amenities', href: '/servizi' },
  { key: 'nav.location', href: '/location' },
  { key: 'nav.contact', href: '/contatti' },
];

type NavItem = { key: UiKey; href: string; mobileOnly?: boolean };
