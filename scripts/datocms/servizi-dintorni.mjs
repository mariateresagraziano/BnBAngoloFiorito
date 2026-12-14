// Crea su DatoCMS le schede uniche "Servizi" e "Nei dintorni" con i testi di servizi-dintorni.json.
// Da lanciare una volta sola:  node --env-file=.env scripts/datocms/servizi-dintorni.mjs
// I modelli che esistono già non vengono modificati.
import { readFileSync } from 'node:fs';
import { buildClient } from '@datocms/cma-client-node';

const client = buildClient({ apiToken: process.env.DATOCMS_CMA_TOKEN });
const pages = JSON.parse(readFileSync(new URL('servizi-dintorni.json', import.meta.url), 'utf8'));
const models = await client.itemTypes.list();

for (const { name, api_key, hint, sections } of pages) {
  if (models.some((m) => m.api_key === api_key)) {
    console.log(`"${name}" esiste già: nessuna modifica.`);
    continue;
  }
  const model = await client.itemTypes.create({
    name,
    api_key,
    hint,
    singleton: true,
    draft_mode_active: false,
    all_locales_required: false,
  });
  for (const [s, { title, fields }] of sections.entries()) {
    const fieldset = title && (await client.fieldsets.create(model.id, { title, position: s + 1 }));
    for (const [i, { api_key, label }] of fields.entries()) {
      await client.fields.create(model.id, {
        label,
        api_key,
        field_type: 'text',
        localized: true,
        position: i + 1,
        validators: { required: {} },
        appearance: { editor: 'textarea', parameters: {}, addons: [] },
        ...(fieldset && { fieldset: { type: 'fieldset', id: fieldset.id } }),
      });
    }
  }
  const texts = sections.flatMap((s) => s.fields).map((f) => [f.api_key, f.value]);
  const record = await client.items.create({ item_type: { type: 'item_type', id: model.id }, ...Object.fromEntries(texts) });
  console.log(`Creata "${name}": ${texts.length} testi, stato ${record.meta.status}.`);
}
