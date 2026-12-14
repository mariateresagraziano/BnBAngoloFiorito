# Pubblicazione del sito

Il workflow [deploy.yml](.github/workflows/deploy.yml) costruisce il sito e lo carica su Aruba via FTP:

- a ogni push su `master`
- quando l'editor preme "Pubblica il sito" su DatoCMS
- a mano, da GitHub: Actions > Deploy su Aruba > Run workflow

> Token, password e chiavi non vanno mai scritti in questo file né in altri file del repository.

Le fasi vanno seguite in ordine: il pulsante di DatoCMS avvia il deploy, che quindi deve già funzionare; Google va per ultimo, quando il sito nuovo è online.

## Fase 1: preparazione

- [ ] **1. Testi.** Far approvare al cliente titoli e descrizioni per Google (`src/data/seo.ts`), la frase sulla prenotazione diretta nella pagina Prenota e il CAP (`src/data/site.ts`).
- [ ] **2. Controllo visivo.** Guardare il sito nel browser, anche da telefono, soprattutto la pagina Prenota.
- [ ] **3. Turnstile.** Su Cloudflare, creare le chiavi vere per `bnbangolofiorito.com`, se non ci sono già.
- [ ] **4. Email.** Verificare che la casella mittente del form (`from_email` in `config.php`) esista su Aruba.
- [ ] **5. Backup.** Scaricare da Aruba tutto il vecchio sito, compreso `.htaccess`, che verrà sovrascritto. Se contiene impostazioni di Aruba (per esempio la versione di PHP), riportarle in `public/.htaccess`.

## Fase 2: prima messa online

- [ ] **1. Merge su `master`.** Il workflow parte e si ferma con un errore, perché mancano le configurazioni: è previsto. Non inserirle prima, altrimenti il merge pubblica subito il sito senza prova.
- [ ] **2. Configurazione su GitHub**, in Settings > Secrets and variables > Actions.

  | Tipo | Nome | Valore |
  |---|---|---|
  | Secret | `FTP_SERVER` | server FTP di Aruba |
  | Secret | `FTP_USERNAME` | utente FTP |
  | Secret | `FTP_PASSWORD` | password FTP |
  | Secret | `DATOCMS_API_TOKEN` | token **Read-only** di DatoCMS, mai quello Admin |
  | Variable | `PUBLIC_TURNSTILE_SITE_KEY` | chiave pubblica di Cloudflare Turnstile |
  | Variable | `FTP_SERVER_DIR` | cartella pubblica del sito su Aruba, con `/` finale |
  | Variable | `FTP_PROTOCOL` | facoltativa, se non c'è vale `ftps` |

- [ ] **3. Prova.** Avviare il workflow a mano con `dry_run` attivo: mostra cosa cambierebbe, senza caricare niente. Controllare che la cartella sia quella giusta.
- [ ] **4. Configurazione del form.** Caricare a mano `config.php` nella cartella `api/` sul server, creandola se non c'è. Parte da `public/api/config.example.php`, con la chiave segreta vera di Turnstile. Il workflow non lo carica e non lo cancella. Va fatto prima di pubblicare, così i form funzionano da subito.
- [ ] **5. Pubblicazione.** Avviare il workflow senza `dry_run`.
- [ ] **6. Controllo.** Aprire la home, qualche pagina in italiano e in inglese e un vecchio indirizzo (per esempio `/camere.php`). Inviare una richiesta di prova da entrambi i form.
- [ ] **7. Pulizia.** Cancellare da Aruba i file del vecchio sito. Non toccare `api/config.php` e `.ftp-deploy-sync-state.json`.

## Fase 3: pulsante "Pubblica il sito" su DatoCMS

- [ ] **1. Token GitHub.** Settings > Developer settings > Fine-grained tokens. Repository: solo `BnBAngoloFiorito`. Permesso: **Actions: Read and write**. Segnarsi la scadenza.
- [ ] **2. Build trigger.** Nelle impostazioni del progetto DatoCMS, creare un build trigger "Custom webhook" chiamato "Pubblica il sito".
  - URL: `https://api.github.com/repos/mariateresagraziano/BnBAngoloFiorito/actions/workflows/deploy.yml/dispatches`
  - Headers:
    - `Authorization: Bearer <token GitHub>`
    - `Accept: application/vnd.github+json`
    - `X-GitHub-Api-Version: 2026-03-10`
  - Payload: `{"ref": "master"}`
- [ ] **3. Esito.** Copiare l'indirizzo per l'esito fornito da DatoCMS nel secret GitHub `DATOCMS_DEPLOY_WEBHOOK`. Così l'editor vede se la pubblicazione è riuscita.
- [ ] **4. Prova.** Modificare un testo, premere il pulsante e controllare che il workflow parta, che DatoCMS mostri l'esito e che il sito si aggiorni.
- [ ] **5. Editor.** Mostrare all'editor come si usa: salvare e pubblicare il contenuto, poi premere "Pubblica il sito".

Il ruolo Editor può premere il pulsante ma non modificarne le impostazioni.

## Fase 4: Google

- [ ] **1. Dati strutturati.** Controllare la home su [validator.schema.org](https://validator.schema.org).
- [ ] **2. Search Console.** Aggiungere il dominio su [Google Search Console](https://search.google.com/search-console) e verificarlo con un record DNS su Aruba.
- [ ] **3. Sitemap.** Inviare `https://www.bnbangolofiorito.com/sitemap-index.xml`.
- [ ] **4. Indicizzazione.** Con "Controllo URL", chiedere l'indicizzazione di home, Camere, Tariffe e Prenota.
- [ ] **5. Profilo dell'attività** (la scheda su Google Maps). Controllare che indirizzo, telefono e sito coincidano con quelli del sito e usare la pagina Prenota come link per prenotare.

## Fase 5: dopo 2-4 settimane

- [ ] **1. Copertura.** In Search Console, controllare le pagine indicizzate e gli eventuali errori 404 dei vecchi indirizzi.
- [ ] **2. Risultati.** Cercare "b&b civitavecchia porto" e verificare come appaiono titolo e descrizione.

## Se qualcosa non va

- **Il workflow si ferma subito:** manca una configurazione, il nome è nell'errore.
- **La build fallisce:** spesso è un contenuto obbligatorio mancante o non valido su DatoCMS. Il sito online resta com'era.
- **Il pulsante non fa partire niente:** probabilmente il token GitHub è scaduto. Crearne uno nuovo e aggiornarlo nel build trigger.
