// Crea su DatoCMS la scheda unica "Home" e ordina il menu come le pagine del sito.
// Da lanciare una volta sola:  node --env-file=.env scripts/datocms/home.mjs
// Se il modello esiste già non lo modifica.
import { buildClient } from '@datocms/cma-client-node';

const client = buildClient({ apiToken: process.env.DATOCMS_CMA_TOKEN });

const API_KEY = 'home_page';
const slideHint = 'Frase breve sopra la foto: al massimo 160 caratteri.';
const slide = { hint: slideHint, validators: { length: { max: 160 } } };
const texts = [
  {
    label: 'Slide 1: Bed & Breakfast',
    api_key: 'slide_bnb',
    ...slide,
    value: {
      it: 'Un angolo fiorito nel quale rilassarsi tra i profumi e i colori del Mediterraneo.',
      en: 'A flowered corner that offers a unique opportunity to relax among the colors and fragrances of the Mediterranean.',
    },
  },
  {
    label: 'Slide 2: Le nostre camere',
    api_key: 'slide_rooms',
    ...slide,
    value: {
      it: 'Due camere, dotate di tutti i comfort, immerse nel silenzio e nella quiete di un quartiere residenziale.',
      en: 'Two rooms are equipped with all comforts. They are immersed in the silence of a residential neighborhood.',
    },
  },
  {
    label: 'Slide 3: Location',
    api_key: 'slide_location',
    ...slide,
    value: {
      it: "Il posto ideale per una sosta a due passi da Roma, adatto a chi vuole combinare mare e città d'arte.",
      en: 'The ideal place for a stop a few steps from Rome, suitable for those who want to combine sea and city.',
    },
  },
  {
    label: 'Un angolo verde',
    api_key: 'motto_text',
    hint: 'Presentazione del B&B. Compare anche nella pagina Chi siamo.',
    value: {
      it: "Un angolo fiorito nel quale rilassarsi tra i profumi e i colori del Mediterraneo. Il posto ideale per una sosta a due passi da Roma, dal porto di Civitavecchia e dalla città etrusca di Tarquinia. Adatto a chi vuole combinare mare e città d'arte.",
      en: 'A Flowered Corner in which to relax among the colors and fragrances of the Mediterranean. We are ideally situated a short drive from the train station and port of Civitavecchia. Nearby Rome and Tarquinia are easily accessible for unforgettable day trips.',
    },
  },
  {
    label: 'Introduzione ai servizi',
    api_key: 'amenities_intro',
    hint: 'Frase sopra l’elenco dei servizi in home. I singoli servizi sono nella scheda Servizi.',
    value: {
      it: 'I proprietari vivono nella stessa struttura e sono sempre disponibili ad aiutare i loro ospiti.',
      en: 'The owners live in the same structure and are always available to help guests arranging their stay and trips in the area nearby.',
    },
  },
];

const models = await client.itemTypes.list();
if (models.some((m) => m.api_key === API_KEY)) {
  console.log('Il modello "Home" esiste già: nessuna modifica.');
} else {
  const model = await client.itemTypes.create({
    name: 'Home',
    api_key: API_KEY,
    singleton: true,
    draft_mode_active: false,
    all_locales_required: false,
    hint: 'Testi della pagina iniziale.',
  });
  for (const [i, { value, validators, ...field }] of texts.entries()) {
    await client.fields.create(model.id, {
      ...field,
      field_type: 'text',
      localized: true,
      position: i + 1,
      validators: { required: {}, ...validators },
      appearance: { editor: 'textarea', parameters: {}, addons: [] },
    });
  }
  const record = await client.items.create({
    item_type: { type: 'item_type', id: model.id },
    ...Object.fromEntries(texts.map((t) => [t.api_key, t.value])),
  });
  console.log(`Creata la scheda "Home", stato ${record.meta.status}.`);
}

// Menu nell'ordine delle pagine del sito
const order = ['Home', 'Chi siamo', 'Camere', 'Tariffe', 'Servizi', 'Nei dintorni', 'Orari', 'Regolamento', 'Privacy policy'];
const items = (await client.menuItems.list()).filter((item) => !item.parent);
for (const [i, label] of order.entries()) {
  const item = items.find((m) => m.label === label);
  if (item) await client.menuItems.update(item.id, { position: i + 1 });
}
console.log('Menu:', (await client.menuItems.list()).filter((m) => !m.parent).sort((a, b) => a.position - b.position).map((m) => m.label).join(', '));
