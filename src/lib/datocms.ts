// Lettura dei contenuti da DatoCMS (API GraphQL in sola lettura). Usata solo in build: il sito pubblicato non chiama DatoCMS.
// Ogni errore blocca la build, così online resta la versione precedente.
import { langs } from '../i18n/config';

export async function datoQuery<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const token = import.meta.env.DATOCMS_API_TOKEN;
  if (!token) throw new Error('DatoCMS: manca DATOCMS_API_TOKEN nel file .env (vedi .env.example)');

  const res = await fetch('https://graphql.datocms.com/', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });
  if (!res.ok) throw new Error(`DatoCMS: risposta ${res.status} ${await res.text()}`);

  const { data, errors } = (await res.json()) as { data: T; errors?: { message: string }[] };
  if (errors?.length) throw new Error(`DatoCMS: ${errors.map((e) => e.message).join('; ')}`);
  return data;
}

// Le lingue del sito (src/i18n/config.ts) devono esistere anche su DatoCMS
const { _site } = await datoQuery<{ _site: { locales: string[] } }>('{ _site { locales } }');
const missing = langs.filter((lang) => !_site.locales.includes(lang));
if (missing.length) throw new Error(`DatoCMS: lingue da aggiungere nelle impostazioni del progetto: ${missing.join(', ')}`);
