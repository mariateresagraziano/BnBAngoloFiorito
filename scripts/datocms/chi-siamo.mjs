// Crea su DatoCMS la scheda unica "Chi siamo" e carica le foto delle gallerie da src/assets/images/galleria/.
// Da lanciare una volta sola:  node --env-file=.env scripts/datocms/chi-siamo.mjs
// Se il modello esiste già non modifica nulla.
import { mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildClient } from '@datocms/cma-client-node';
import sharp from 'sharp';

const client = buildClient({ apiToken: process.env.DATOCMS_CMA_TOKEN });

const API_KEY = 'about_page';
const SOURCE = 'src/assets/images/galleria';
const galleries = [
  { api_key: 'garden_photos', label: 'Foto: Il giardino', prefix: 'giardino' },
  { api_key: 'bnb_photos', label: 'Foto: Il B&B', prefix: 'bnb' },
  { api_key: 'city_photos', label: 'Foto: La nostra città', prefix: 'cv' },
  { api_key: 'venue_photos', label: 'Foto: Ristoranti e locali', prefix: 'movida' },
];

const models = await client.itemTypes.list();
if (models.some((m) => m.api_key === API_KEY)) {
  console.log('Il modello "Chi siamo" esiste già: nessuna modifica.');
  process.exit(0);
}

// 1. Foto: lato lungo massimo 2400 px, senza metadati (posizione GPS compresa)
const tmp = mkdtempSync(join(tmpdir(), 'galleria-'));
const photos = {};
let bytes = 0;
for (const { api_key, prefix } of galleries) {
  const files = readdirSync(SOURCE)
    .filter((f) => f.startsWith(prefix))
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  photos[api_key] = [];
  for (const file of files) {
    const localPath = join(tmp, file);
    const { size } = await sharp(join(SOURCE, file))
      .rotate()
      .resize(2400, 2400, { fit: 'inside', withoutEnlargement: true })
      .jpeg({ quality: 82, mozjpeg: true })
      .toFile(localPath);
    bytes += size;
    const upload = await client.uploads.createFromLocalFile({ localPath, filename: file, skipCreationIfAlreadyExists: true });
    photos[api_key].push({ upload_id: upload.id });
  }
  console.log(`${prefix}: ${files.length} foto`);
}
rmSync(tmp, { recursive: true });
console.log(`Caricati ${(bytes / 1e6).toFixed(1)} MB.`);

// 2. Modello e scheda
const model = await client.itemTypes.create({
  name: 'Chi siamo',
  api_key: API_KEY,
  singleton: true,
  draft_mode_active: false,
  hint: 'Contenuti della pagina Chi siamo.',
});
for (const [i, { api_key, label }] of galleries.entries()) {
  await client.fields.create(model.id, {
    label,
    api_key,
    field_type: 'gallery',
    position: i + 1,
    hint: 'Trascina le foto per cambiarne l’ordine. Formati JPG, PNG o WebP, massimo 5 MB per foto.',
    validators: {
      size: { min: 1 },
      extension: { extensions: ['jpg', 'jpeg', 'png', 'webp'] },
      file_size: { max_value: 5, max_unit: 'MB' },
    },
  });
}
const record = await client.items.create({ item_type: { type: 'item_type', id: model.id }, ...photos });
console.log(`Creata la scheda "Chi siamo", stato ${record.meta.status}.`);
