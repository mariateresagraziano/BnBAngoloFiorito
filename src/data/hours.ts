// Orari di check-in, check-out e colazione: scheda "Orari" su DatoCMS, nel formato "15:00".
import { datoQuery } from '../lib/datocms';
import type { Lang } from '../i18n/config';

interface Hours {
  checkInFrom: string;
  checkInTo: string;
  checkOutBy: string;
  breakfastFrom: string;
  breakfastTo: string;
}

const { openingHour } = await datoQuery<{ openingHour: Hours | null }>(
  '{ openingHour { checkInFrom checkInTo checkOutBy breakfastFrom breakfastTo } }',
);
if (!openingHour) throw new Error('DatoCMS: la scheda "Orari" è vuota o non pubblicata');

export const hours = openingHour;

/** "15:00" → "15.00"; in inglese "3.00 p.m." */
export function formatTime(time: string, lang: Lang): string {
  const [h, m] = time.split(':');
  const hour = Number(h);
  return lang === 'en' ? `${hour % 12 || 12}.${m} ${hour < 12 ? 'a.m.' : 'p.m.'}` : `${hour}.${m}`;
}
