// Crea su DatoCMS la scheda unica "Orari" con gli orari attuali. Da lanciare una volta sola:
//   node --env-file=.env scripts/datocms/orari.mjs
// Se il modello esiste già non modifica nulla.
import { buildClient } from '@datocms/cma-client-node';

const client = buildClient({ apiToken: process.env.DATOCMS_CMA_TOKEN });

const API_KEY = 'opening_hour';
const fields = [
  { api_key: 'check_in_from', label: 'Check-in: dalle', value: '15:00' },
  { api_key: 'check_in_to', label: 'Check-in: alle', value: '21:00' },
  { api_key: 'check_out_by', label: 'Check-out: entro le', value: '11:00' },
  { api_key: 'breakfast_from', label: 'Colazione: dalle', value: '07:00' },
  { api_key: 'breakfast_to', label: 'Colazione: alle', value: '10:00' },
];

const models = await client.itemTypes.list();
if (models.some((m) => m.api_key === API_KEY)) {
  console.log('Il modello "Orari" esiste già: nessuna modifica.');
  process.exit(0);
}

const model = await client.itemTypes.create({
  name: 'Orari',
  api_key: API_KEY,
  singleton: true,
  draft_mode_active: false,
  hint: 'Orari mostrati nella pagina Camere e nella home. Se li cambi, aggiorna anche i testi di Tariffe e Regolamento.',
});

for (const [i, { api_key, label }] of fields.entries()) {
  await client.fields.create(model.id, {
    label,
    api_key,
    field_type: 'string',
    position: i + 1,
    hint: 'Formato 24 ore, ad esempio 15:00. Il sito lo adatta da solo a ogni lingua.',
    validators: {
      required: {},
      format: {
        custom_pattern: '^([01][0-9]|2[0-3]):[0-5][0-9]$',
        description: "Scrivi l'orario con quattro cifre, ad esempio 09:30 oppure 15:00",
      },
    },
  });
}

const record = await client.items.create({
  item_type: { type: 'item_type', id: model.id },
  ...Object.fromEntries(fields.map((f) => [f.api_key, f.value])),
});

console.log(`Creata la scheda "Orari" (modello ${model.id}, record ${record.id}, stato ${record.meta.status}).`);
