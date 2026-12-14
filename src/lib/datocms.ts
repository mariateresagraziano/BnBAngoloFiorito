// Collegamento a DatoCMS, in sola lettura. Usato solo in build dai loader: il sito pubblicato non chiama DatoCMS.
// Ogni errore blocca la build, così online resta la versione precedente.
import { executeQuery } from '@datocms/cda-client';
import type { TadaDocumentNode } from 'gql.tada';
import { LocalesQuery } from '@graphql/query/site';
import { langs } from '@i18n/config';

async function request<Result, Variables>(query: TadaDocumentNode<Result, Variables>, variables?: Variables) {
  const token = import.meta.env.DATOCMS_API_TOKEN;
  if (!token) throw new Error('DatoCMS: manca DATOCMS_API_TOKEN nel file .env (vedi .env.example)');
  return executeQuery(query, { token, variables });
}

/** Le lingue del sito (src/i18n/config.ts) devono esistere anche su DatoCMS. Controllo fatto una volta per build. */
let localesCheck: Promise<void> | undefined;
async function checkLocales() {
  const { _site } = await request(LocalesQuery);
  const missing = langs.filter((lang) => !_site.locales.includes(lang));
  if (missing.length) throw new Error(`DatoCMS: lingue da aggiungere nelle impostazioni del progetto: ${missing.join(', ')}`);
}

export async function datoQuery<Result, Variables>(query: TadaDocumentNode<Result, Variables>, variables?: Variables) {
  await (localesCheck ??= checkLocales());
  return request(query, variables);
}
