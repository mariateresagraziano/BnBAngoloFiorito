import { languages, type Lang } from '../i18n/config';

/** Orario di DatoCMS nel formato della lingua: "15:00" → "15.00"; in inglese "3.00 p.m." */
export function formatTime(time: string, lang: Lang): string {
  const [h, m] = time.split(':');
  const hour = Number(h);
  return lang === 'en' ? `${hour % 12 || 12}.${m} ${hour < 12 ? 'a.m.' : 'p.m.'}` : `${hour}.${m}`;
}

/** Testo semplice di DatoCMS diviso in paragrafi: li separa una riga vuota */
export const paragraphs = (text: string) => text.split(/\n\s*\n/);

/** Data di DatoCMS come mese e anno: "2025-10-01" → "Ottobre 2025" */
export function formatMonth(date: string, lang: Lang): string {
  const text = new Intl.DateTimeFormat(languages[lang], { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(date));
  return text.charAt(0).toUpperCase() + text.slice(1);
}
