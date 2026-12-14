// Aggiunge alla scheda "Chi siamo" i testi della pagina (dopo chi-siamo.mjs). Da lanciare una volta sola:
//   node --env-file=.env scripts/datocms/chi-siamo-testi.mjs
// Se i campi esistono già non modifica nulla.
import { buildClient } from '@datocms/cma-client-node';

const client = buildClient({ apiToken: process.env.DATOCMS_CMA_TOKEN });

const texts = [
  {
    api_key: 'gallery_intro',
    label: 'Introduzione alla galleria',
    hint: 'Breve testo sopra le foto.',
    position: 1,
    value: {
      it: 'La villa si trova su un lotto di 1000 metri quadrati dove potete godervi la vegetazione mediterranea e il sole.',
      en: 'The B&B is part of a villa found on a 1000 meter squared lot rich in Mediterranean vegetation and sunshine. In the garden, guests may enjoy breakfast and the hospitality of the owners.',
    },
  },
  {
    api_key: 'where_text',
    label: 'Dove siamo',
    hint: 'Testo accanto alla mappa. Lascia una riga vuota per iniziare un nuovo paragrafo.',
    position: 6,
    value: {
      it: [
        'Il B&B fa parte di una villa situata in un quartiere tranquillo a soli 1,2 km dal porto e dalla stazione ferroviaria di Civitavecchia. La zona è ben servita da negozi e ristoranti. Rappresenta un ottimo punto di partenza per raggiungere la capitale Roma: culla di storia, arte e cultura, ma anche shopping e buon cibo.',
        'Gli ospiti possono godere di spiagge vicine, visitare rinomati siti archeologici e storici, come le Terme di Traiano di Civitavecchia, Pyrgi di Santa Severa, Cerveteri e la famosa necropoli nella città etrusca di Tarquinia.',
      ].join('\n\n'),
      en: [
        'The B&B is strategically positioned and ideal for travelers who seek variety in their holiday experience. Guests can enjoy nearby beaches, visit renowned archeological and historic sites, such as the "Terme di Traiano Civitavecchia", Pyrgi (Santa Severa), Cerveteri, and the notorious necropoli in the Etruscan town of Tarquinia.',
        'Rome is a mere 45 minute train ride, with trains leaving for St. Peter’s station every 30 minutes. The "Ficoncella" natural springs, noted for their therapeutic and healing qualities, are 4km away, while the "Madonna delle lacrime di Civitavecchia" religious sanctuary may be reached by car in 5 minutes. Family fun at the "Aquafelix" water park is also a short drive away in Civitavecchia.',
      ].join('\n\n'),
    },
  },
];

const model = await client.itemTypes.find('about_page');
const fields = await client.fields.list(model.id);
if (fields.some((f) => texts.some((t) => t.api_key === f.api_key))) {
  console.log('I testi esistono già: nessuna modifica.');
  process.exit(0);
}

// Le traduzioni sono facoltative: se manca una lingua il sito mostra l'italiano
await client.itemTypes.update(model.id, { all_locales_required: false });

for (const { api_key, label, hint, position } of texts) {
  await client.fields.create(model.id, {
    label,
    api_key,
    field_type: 'text',
    localized: true,
    hint,
    position,
    validators: { required: {} },
    appearance: { editor: 'textarea', parameters: {}, addons: [] },
  });
}

const [record] = await client.items.list({ filter: { type: 'about_page' } });
const updated = await client.items.update(record.id, Object.fromEntries(texts.map((t) => [t.api_key, t.value])));
console.log(`Testi aggiunti alla scheda "Chi siamo", stato ${updated.meta.status}.`);
