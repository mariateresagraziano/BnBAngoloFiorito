// Crea su DatoCMS le camere (testi e foto da src/assets/images/camere/) e l'introduzione della pagina Camere.
// Da lanciare una volta sola:  node --env-file=.env scripts/datocms/camere.mjs
// Se i modelli esistono già non modifica nulla.
import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildClient } from '@datocms/cma-client-node';
import sharp from 'sharp';

const client = buildClient({ apiToken: process.env.DATOCMS_CMA_TOKEN });

const SOURCE = 'src/assets/images/camere';
const intro = {
  it: 'Il B&B si compone di due camere a tema, la camera Africa e la camera Oxford, ognuna delle quali rispecchia le variegate esperienze internazionali della sua proprietaria.',
  en: 'The B&B consists of two theme rooms, Africa room and Oxford room, each reflecting the varied international experiences of its owner.',
};
const rooms = [
  {
    name: 'Africa',
    description: {
      it: "Una meravigliosa stanza in cui godersi l'atmosfera africana con mobili pregiati provenienti dal continente stesso.",
      en: 'A wonderful room where you can experience the distinct atmosphere of East Africa, with fine furniture from the continent itself.',
    },
    guests: { it: '3 adulti o 2 adulti + 2 bambini', en: '3 adults or 2 adults + 2 children' },
    beds: { it: '1 letto matrimoniale + 1 piazza e mezza', en: '1 double bed + 1 three-quarter bed' },
  },
  {
    name: 'Oxford',
    description: {
      it: 'Camera doppia in stile inglese. Una stanza piena di luce naturale e fornita di ogni comfort.',
      en: 'Double room furnished in the typical English style, full of natural light and equipped with every comfort.',
    },
    guests: { it: '2 adulti', en: '2 adults' },
    beds: { it: '1 letto matrimoniale', en: '1 double bed' },
  },
];

const models = await client.itemTypes.list();
if (models.some((m) => ['room', 'rooms_page', 'room_page'].includes(m.api_key))) {
  console.log('I modelli delle camere esistono già: nessuna modifica.');
  process.exit(0);
}

const textarea = { editor: 'textarea', parameters: {}, addons: [] };

// 1. Introduzione della pagina
const page = await client.itemTypes.create({
  name: 'Camere: introduzione',
  api_key: 'room_page',
  singleton: true,
  draft_mode_active: false,
  all_locales_required: false,
  hint: 'Testo in cima alla pagina Camere.',
});
await client.fields.create(page.id, {
  label: 'Introduzione',
  api_key: 'intro',
  field_type: 'text',
  localized: true,
  validators: { required: {} },
  appearance: textarea,
});
await client.items.create({ item_type: { type: 'item_type', id: page.id }, intro });

// 2. Camere
const room = await client.itemTypes.create({
  name: 'Camera',
  api_key: 'room',
  draft_mode_active: false,
  all_locales_required: false,
  hint: 'Descrizione e foto delle camere. Per aggiungere o eliminare una camera contatta chi gestisce il sito.',
});
const nameField = await client.fields.create(room.id, {
  label: 'Camera',
  api_key: 'name',
  field_type: 'string',
  position: 1,
  hint: 'Non modificare: collega la scheda alla camera sul sito.',
  validators: { required: {}, unique: {}, enum: { values: rooms.map((r) => r.name) } },
});
const localized = [
  { api_key: 'description', label: 'Descrizione', field_type: 'text', appearance: textarea },
  { api_key: 'guests', label: 'Ospiti', field_type: 'string', hint: 'Ad esempio: 2 adulti' },
  { api_key: 'beds', label: 'Letti', field_type: 'string', hint: 'Ad esempio: 1 letto matrimoniale' },
];
for (const [i, field] of localized.entries()) {
  await client.fields.create(room.id, { ...field, localized: true, position: i + 2, validators: { required: {} } });
}
await client.fields.create(room.id, {
  label: 'Foto',
  api_key: 'photos',
  field_type: 'gallery',
  position: 5,
  hint: 'Trascina le foto per cambiarne l’ordine. Formati JPG, PNG o WebP, massimo 5 MB per foto.',
  validators: {
    size: { min: 1 },
    extension: { extensions: ['jpg', 'jpeg', 'png', 'webp'] },
    file_size: { max_value: 5, max_unit: 'MB' },
  },
});
await client.itemTypes.update(room.id, { title_field: { type: 'field', id: nameField.id } });

// Foto: lato lungo massimo 2400 px, senza metadati (posizione GPS compresa)
const tmp = mkdtempSync(join(tmpdir(), 'camere-'));
for (const data of rooms) {
  const files = readdirSync(SOURCE)
    .filter((f) => f.startsWith(data.name.toLowerCase()))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const photos = [];
  for (const file of files) {
    const localPath = join(tmp, file);
    await sharp(join(SOURCE, file))
      .rotate()
      .resize(2400, 2400, { fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(localPath);
    const upload = await client.uploads.createFromLocalFile({ localPath, filename: file, skipCreationIfAlreadyExists: true });
    photos.push({ upload_id: upload.id });
  }
  const record = await client.items.create({ item_type: { type: 'item_type', id: room.id }, ...data, photos });
  console.log(`Camera ${data.name}: ${photos.length} foto, stato ${record.meta.status}.`);
}
rmSync(tmp, { recursive: true });

// 3. Menu: "Camere" con dentro introduzione e camere
const items = await client.menuItems.list();
const group = await client.menuItems.create({ label: 'Camere', position: items.length + 1 });
for (const [label, model, position] of [['Introduzione', page, 1], ['Le camere', room, 2]]) {
  const item = items.find((i) => i.item_type?.id === model.id);
  if (item) await client.menuItems.update(item.id, { label, position, parent: { type: 'menu_item', id: group.id } });
}
console.log('Menu aggiornato.');
