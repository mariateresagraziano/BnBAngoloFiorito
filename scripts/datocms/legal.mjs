// Crea su DatoCMS le schede uniche "Regolamento" e "Privacy policy" con i testi in scripts/datocms/legal/.
// Da lanciare una volta sola:  node --env-file=.env scripts/datocms/legal.mjs
// I modelli che esistono già non vengono modificati.
import { existsSync, readFileSync } from 'node:fs';
import { buildClient } from '@datocms/cma-client-node';

const client = buildClient({ apiToken: process.env.DATOCMS_CMA_TOKEN });

const pages = [
  {
    file: 'regolamento',
    name: 'Regolamento',
    api_key: 'house_rule',
    hint: 'Testo completo della pagina Regolamento. Se cambi gli orari qui, aggiorna anche la scheda Orari.',
  },
  { file: 'policy', name: 'Privacy policy', api_key: 'privacy_policy', hint: 'Testo completo della pagina Privacy policy.' },
];

const smartQuotes = (text) => text.replace(/"([^"]*)"/g, '“$1”').replace(/'/g, '’');

/** Testo con **grassetto**, *corsivo*, email e indirizzi www → nodi Structured Text */
function inline(text) {
  const active = new Set();
  const nodes = [];
  for (const token of text.split(/(\*\*|\*|[\w.]+@[\w-]+\.\w+|www\.[\w-]+\.\w+)/)) {
    if (!token) continue;
    if (token === '**' || token === '*') {
      const mark = token === '**' ? 'strong' : 'emphasis';
      if (!active.delete(mark)) active.add(mark);
      continue;
    }
    const span = { type: 'span', value: smartQuotes(token), ...(active.size && { marks: [...active] }) };
    const url = token.includes('@') && !token.includes(' ') ? `mailto:${token}` : /^www\.\S+$/.test(token) ? `http://${token}` : null;
    nodes.push(url ? { type: 'link', url, children: [span] } : span);
  }
  return nodes;
}

function parse(path) {
  const [, title, body] = readFileSync(path, 'utf8').match(/^---\ntitle: (.*)\n---\n([\s\S]*)$/);
  const children = body
    .trim()
    .split(/\n{2,}/)
    .map((block) =>
      block.startsWith('### ')
        ? { type: 'heading', level: 3, children: inline(block.slice(4)) }
        : { type: 'paragraph', children: inline(block.replace(/<br \/>\n/g, '\n')) },
    );
  return { title, body: { schema: 'dast', document: { type: 'root', children } } };
}

const models = await client.itemTypes.list();

for (const { file, name, api_key, hint } of pages) {
  if (models.some((m) => m.api_key === api_key)) {
    console.log(`"${name}" esiste già: nessuna modifica.`);
    continue;
  }
  const texts = Object.fromEntries(
    ['it', 'en']
      .map((lang) => [lang, new URL(`legal/${lang}/${file}.md`, import.meta.url)])
      .filter(([, path]) => existsSync(path))
      .map(([lang, path]) => [lang, parse(path)]),
  );

  const model = await client.itemTypes.create({
    name,
    api_key,
    singleton: true,
    draft_mode_active: false,
    // Le traduzioni sono facoltative: se manca una lingua il sito mostra l'italiano
    all_locales_required: false,
    hint,
  });
  await client.fields.create(model.id, {
    label: 'Titolo',
    api_key: 'title',
    field_type: 'string',
    localized: true,
    position: 1,
    validators: { required: {} },
  });
  await client.fields.create(model.id, {
    label: 'Testo',
    api_key: 'body',
    field_type: 'structured_text',
    localized: true,
    position: 2,
    hint: "I titoli delle sezioni formano l'indice in cima alla pagina.",
    validators: {
      required: {},
      structured_text_blocks: { item_types: [] },
      structured_text_links: { item_types: [] },
    },
    appearance: {
      editor: 'structured_text',
      parameters: {
        nodes: ['heading', 'link', 'list'],
        marks: ['strong', 'emphasis'],
        heading_levels: [3],
        show_links_target_blank: false,
      },
      addons: [],
    },
  });

  const localized = (key) => Object.fromEntries(Object.entries(texts).map(([lang, text]) => [lang, text[key]]));
  const record = await client.items.create({
    item_type: { type: 'item_type', id: model.id },
    title: localized('title'),
    body: localized('body'),
  });
  console.log(`Creata "${name}" (${Object.keys(texts).join(', ')}), stato ${record.meta.status}.`);
}
