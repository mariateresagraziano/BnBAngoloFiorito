// Lingue del sito con il relativo locale (sitemap, anteprime dei link). Usato anche da astro.config.mjs.
// Per aggiungerne una: voce qui + dizionario <lingua>.ts registrato in ui.ts.
export const languages = {
  it: 'it-IT',
  en: 'en-US',
} as const;

export type Lang = keyof typeof languages;

export const langs = Object.keys(languages) as Lang[];
export const defaultLang: Lang = 'it';
