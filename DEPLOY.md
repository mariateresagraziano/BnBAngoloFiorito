# Pubblicazione del sito

Il workflow [deploy.yml](.github/workflows/deploy.yml) costruisce il sito e lo carica su Aruba via FTP:

- a ogni push su `master`
- quando l'editor preme "Pubblica il sito" su DatoCMS
- a mano, da GitHub: Actions > Deploy su Aruba > Run workflow

> Token, password e chiavi non vanno mai scritti in questo file né in altri file del repository.

## Prima messa online

- [ ] **1. Backup.** Scaricare da Aruba tutto il vecchio sito, compreso `.htaccess`, che verrà sovrascritto. Se contiene impostazioni di Aruba (per esempio la versione di PHP), riportarle in `public/.htaccess`.
- [ ] **2. Merge su `master`.** Il workflow parte e si ferma con un errore, perché mancano le configurazioni: è previsto.
- [ ] **3. Configurazione su GitHub**, in Settings > Secrets and variables > Actions.

  | Tipo | Nome | Valore |
  |---|---|---|
  | Secret | `FTP_SERVER` | server FTP di Aruba |
  | Secret | `FTP_USERNAME` | utente FTP |
  | Secret | `FTP_PASSWORD` | password FTP |
  | Secret | `DATOCMS_API_TOKEN` | token **Read-only** di DatoCMS, mai quello Admin |
  | Variable | `PUBLIC_TURNSTILE_SITE_KEY` | chiave pubblica di Cloudflare Turnstile |
  | Variable | `FTP_SERVER_DIR` | cartella pubblica del sito su Aruba, con `/` finale |
  | Variable | `FTP_PROTOCOL` | facoltativa, se non c'è vale `ftps` |

- [ ] **4. Prova.** Avviare il workflow a mano con `dry_run` attivo: mostra cosa cambierebbe, senza caricare niente. Controllare che la cartella sia quella giusta.
- [ ] **5. Pubblicazione.** Avviare il workflow senza `dry_run`.
- [ ] **6. Configurazione del form.** Caricare a mano `config.php` nella cartella `api/` sul server. Parte da `public/api/config.example.php`, con la chiave segreta vera di Turnstile. Il workflow non lo carica e non lo cancella.
- [ ] **7. Controllo.** Aprire la home, qualche pagina in italiano e in inglese e un vecchio indirizzo (per esempio `/camere.php`). Inviare una richiesta di prova da entrambi i form.
- [ ] **8. Pulizia.** Cancellare da Aruba i file del vecchio sito. Non toccare `api/config.php` e `.ftp-deploy-sync-state.json`.

## Pulsante "Pubblica il sito" su DatoCMS

Da creare quando la prima pubblicazione è riuscita.

- [ ] **1. Token GitHub.** Settings > Developer settings > Fine-grained tokens. Repository: solo `BnBAngoloFiorito`. Permesso: **Actions: Read and write**. Segnarsi la scadenza.
- [ ] **2. Build trigger.** Nelle impostazioni del progetto DatoCMS, creare un build trigger "Custom webhook" chiamato "Pubblica il sito".
  - URL: `https://api.github.com/repos/mariateresagraziano/BnBAngoloFiorito/actions/workflows/deploy.yml/dispatches`
  - Headers:
    - `Authorization: Bearer <token GitHub>`
    - `Accept: application/vnd.github+json`
    - `X-GitHub-Api-Version: 2026-03-10`
  - Payload: `{"ref": "master"}`
- [ ] **3. Esito.** Copiare l'indirizzo per l'esito fornito da DatoCMS nel secret GitHub `DATOCMS_DEPLOY_WEBHOOK`. Così l'editor vede se la pubblicazione è riuscita.
- [ ] **4. Prova.** Premere il pulsante e controllare che il workflow parta e che DatoCMS mostri l'esito.

Il ruolo Editor può premere il pulsante ma non modificarne le impostazioni.

## Se qualcosa non va

- **Il workflow si ferma subito:** manca una configurazione, il nome è nell'errore.
- **La build fallisce:** spesso è un contenuto obbligatorio mancante o non valido su DatoCMS. Il sito online resta com'era.
- **Il pulsante non fa partire niente:** probabilmente il token GitHub è scaduto. Crearne uno nuovo e aggiornarlo nel build trigger.
