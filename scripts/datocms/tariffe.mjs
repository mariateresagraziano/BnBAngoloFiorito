// Crea su DatoCMS prezzi per periodo, soggiorno minimo e condizioni della pagina Tariffe.
// Da lanciare una volta sola:  node --env-file=.env scripts/datocms/tariffe.mjs
// Se i modelli esistono già non modifica nulla.
import { buildClient } from '@datocms/cma-client-node';

const client = buildClient({ apiToken: process.env.DATOCMS_CMA_TOKEN });

const prices = [
  { label: 'Oxford: 1 ospite', api_key: 'oxford_one' },
  { label: 'Oxford: 2 ospiti', api_key: 'oxford_two' },
  { label: 'Africa: 2 ospiti', api_key: 'africa_two' },
  { label: 'Africa: 3 ospiti', api_key: 'africa_three' },
];
const ratePeriods = [
  [{ it: 'Bassa stagione', en: 'Off-season' }, [60, 65, 70, 75]],
  [{ it: 'Pasqua - Ottobre', en: 'Easter - October' }, [65, 70, 75, 80]],
  [{ it: 'Primo Maggio', en: 'Labor day' }, [65, 70, 75, 80]],
  [{ it: '2 Giugno', en: '2nd of June' }, [65, 70, 75, 80]],
  [{ it: 'Luglio', en: 'July' }, [65, 70, 75, 80]],
  [{ it: 'Agosto', en: 'August' }, [70, 75, 80, 85]],
];
const minimumStays = [
  [{ it: 'Bassa stagione', en: 'Off-season' }, 2],
  [{ it: 'Nel mese di Giugno', en: 'In the month of June' }, 3],
  [{ it: 'Nei mesi di Luglio e Agosto', en: 'In the months of July and August' }, 5],
];
const sameInRules = 'Lo stesso testo è anche nel Regolamento: se lo cambi, aggiorna entrambi.';
const texts = [
  {
    label: 'Soggiorno minimo',
    api_key: 'minimum_stay_text',
    hint: 'Testo sopra la tabella del soggiorno minimo.',
    value: {
      it: 'La preghiamo di contattarci telefonicamente per conoscere la durata minima del soggiorno. Potremo verificare insieme la disponibilità e valutare se ci sono sconti o soluzioni personalizzate per il tuo soggiorno.',
      en: 'Please call us to check on the minimum stay, as we can verify availability and discuss potential discounts or customized solutions for your trip.',
    },
  },
  {
    label: 'Tassa di soggiorno',
    api_key: 'tax_text',
    value: {
      it: 'Previsto il pagamento della tassa di soggiorno in struttura: 3,00€ a persona per notte per massimo 5 notti. Sconti sono disponibili per soggiorni superiori a 1 settimana.',
      en: 'A tourist tax of € 3.00 per person per night is payable at the property, up to a maximum of 5 consecutive nights. Discounts are available for stays over 1 week.',
    },
  },
  {
    label: 'Caparra e pagamento',
    api_key: 'deposit_text',
    hint: sameInRules,
    value: {
      it: 'All’atto della prenotazione si paga il 100% della prima notte oppure il 30% del costo totale del soggiorno attraverso un bonifico istantaneo o altri metodi di pagamento, il restante va saldato al momento del check-in.',
      en: 'When booking you pay 100% of the first night or 30% of the total cost of the stay through an instant bank transfer or other payment methods, the remaining must be paid at check-in.',
    },
  },
  {
    label: 'Check-in, check-out e supplementi',
    api_key: 'hours_text',
    hint: 'Se cambi gli orari, aggiorna anche la scheda Orari e il Regolamento.',
    value: {
      it: "Check in dalle 15:00 alle 21:00, check out dalle 7:00 alle 11:00. Oltre tale fascia d'orario contattare la struttura poiché potrebbe esserci un supplemento di 5€ all'ora dopo le 21:00, 10€ all'ora prima delle 7:00.",
      en: 'Check-in is from 3:00 PM to 9:00 PM. Check-out is from 7:00 AM to 11:00 AM. For arrivals or departures outside these times, please contact the property directly. An additional fee may apply: €5 per hour for check-ins after 9:00 PM, and €10 per hour for check-outs before 7:00 AM.',
    },
  },
  {
    label: 'Cancellazione',
    api_key: 'cancellation_text',
    hint: sameInRules,
    value: {
      it: 'In caso di cancellazioni o modifiche il deposito non verrà rimborsato. In caso di mancata presentazione viene addebitato l’intero importo del soggiorno, la stessa regola vale per partenza anticipata.',
      en: 'In case of cancellations or changes the deposit will not be refunded. The full amount of the stay is charged in case of no-show, the same rule applies to early departure.',
    },
  },
];

const models = await client.itemTypes.list();
if (models.some((m) => ['rate_period', 'minimum_stay', 'rate_page'].includes(m.api_key))) {
  console.log('I modelli delle tariffe esistono già: nessuna modifica.');
  process.exit(0);
}

const base = { draft_mode_active: false, all_locales_required: false };
const ref = (model) => ({ item_type: { type: 'item_type', id: model.id } });
const addFields = async (model, fields) => {
  for (const [i, field] of fields.entries()) {
    await client.fields.create(model.id, { position: i + 1, ...field, validators: { required: {}, ...field.validators } });
  }
};
const period = (hint) => ({ label: 'Periodo', api_key: 'period', field_type: 'string', localized: true, hint });
const euro = (field, hint) => ({ ...field, field_type: 'integer', hint, validators: { number_range: { min: 1 } } });

// 1. Prezzi per periodo
const rate = await client.itemTypes.create({
  ...base,
  name: 'Prezzi per periodo',
  api_key: 'rate_period',
  sortable: true,
  hint: 'Ogni voce è una riga della tabella dei prezzi. Trascina le voci per cambiarne l’ordine.',
});
await addFields(rate, [
  period('Ad esempio: Bassa stagione'),
  ...prices.map((p) => euro(p, 'Prezzo della camera a notte, in euro. Scrivi solo il numero.')),
]);
for (const [i, [name, values]] of ratePeriods.entries()) {
  const amounts = Object.fromEntries(prices.map((p, j) => [p.api_key, values[j]]));
  await client.items.create({ ...ref(rate), period: name, ...amounts, position: i + 1 });
}

// 2. Soggiorno minimo
const stay = await client.itemTypes.create({
  ...base,
  name: 'Soggiorno minimo',
  api_key: 'minimum_stay',
  sortable: true,
  hint: 'Ogni voce è una riga della tabella del soggiorno minimo. Trascina le voci per cambiarne l’ordine.',
});
await addFields(stay, [
  period('Ad esempio: Nel mese di Giugno'),
  { label: 'Notti', api_key: 'nights', field_type: 'integer', hint: 'Numero minimo di notti.', validators: { number_range: { min: 1 } } },
]);
for (const [i, [name, nights]] of minimumStays.entries()) {
  await client.items.create({ ...ref(stay), period: name, nights, position: i + 1 });
}

// 3. Condizioni
const page = await client.itemTypes.create({
  ...base,
  name: 'Tariffe: condizioni',
  api_key: 'rate_page',
  singleton: true,
  hint: 'Colazione, condizioni e data di aggiornamento della pagina Tariffe.',
});
await addFields(page, [
  {
    label: 'Listino aggiornato il',
    api_key: 'updated_on',
    field_type: 'date',
    hint: 'Cambiala quando modifichi i prezzi. Il sito mostra solo mese e anno.',
  },
  euro({ label: 'Colazione italiana', api_key: 'italian_breakfast' }, 'Supplemento a persona, in euro. Scrivi solo il numero.'),
  euro({ label: 'Colazione continentale', api_key: 'continental_breakfast' }, 'Supplemento a persona, in euro. Scrivi solo il numero.'),
  ...texts.map(({ value, ...field }) => ({
    ...field,
    field_type: 'text',
    localized: true,
    appearance: { editor: 'textarea', parameters: {}, addons: [] },
  })),
]);
await client.items.create({
  ...ref(page),
  updated_on: '2025-10-01',
  italian_breakfast: 10,
  continental_breakfast: 12,
  ...Object.fromEntries(texts.map((t) => [t.api_key, t.value])),
});

// 4. Menu: "Tariffe" con dentro le tre parti
const items = await client.menuItems.list();
const group = await client.menuItems.create({ label: 'Tariffe', position: items.length + 1 });
for (const [label, model, position] of [['Prezzi per periodo', rate, 1], ['Soggiorno minimo', stay, 2], ['Condizioni', page, 3]]) {
  const item = items.find((i) => i.item_type?.id === model.id);
  if (item) await client.menuItems.update(item.id, { label, position, parent: { type: 'menu_item', id: group.id } });
}
console.log(`Create le tariffe: ${ratePeriods.length} periodi, ${minimumStays.length} soggiorni minimi, condizioni.`);
