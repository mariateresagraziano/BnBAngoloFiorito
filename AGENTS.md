# B&B Angolo Fiorito

Static Astro site in Italian and English, content from DatoCMS, deployed via FTP to Aruba (Apache + PHP).

## Development

- Use the Node version in `.nvmrc`.
- Start the dev server in background mode: `astro dev --background` (then `astro dev stop | status | logs`).
- Before finishing: `astro check` and `astro build` must pass.
- Contents are read at startup: restart the server (or press `s` + Enter) to see changes made on DatoCMS.

## Project structure

- `src/pages/` – routes only, written once for all languages (`[...lang]`)
- `src/components/` – atomic design: `atoms`, `molecules`, `organisms`, `templates`, `pages`
- `src/i18n/` – languages and microcopy (titles, labels, buttons, messages)
- `src/data/` – content only the developer changes (contacts, SEO, icons, cover images), plus what has not moved to DatoCMS yet
- `src/collections/`, `src/graphql/` – content from DatoCMS: loaders, schemas, queries
- `src/lib/` – build-time helpers; `src/scripts/` – browser scripts
- `scripts/datocms/` – one-off scripts that create models and first contents
- `public/` – files copied as they are, including the PHP for the forms

## Conventions

- Reuse existing components; when markup repeats, extract it to the lowest fitting level.
- Never hardcode interface text in components: add it to every dictionary in `src/i18n/`.
- Languages are defined only in `src/i18n/config.ts`. Do not assume there are just two.

## DatoCMS

The editor is not technical and the plan is Free (300 records, 200 MB of files), so:

- Add a field only if the editor will really change it (descriptions, opening hours, prices, gallery photos, terms, privacy policy). Icons, slugs, links and layout stay in the code.
- Labels and hints are in Italian; the menu mirrors the site pages.
- Write each piece of information once.
- Italian is required, other languages are optional and fall back to Italian.
- Missing or invalid required content must stop the build: loaders throw, schemas really validate.
- Resize photos to 2400 px on the long side before uploading.
- Use the primary environment only, no sandboxes.

To add a content:

1. Create the model with a one-off script in `scripts/datocms/` (API keys must be singular).
2. Run `npm run dato:schema` to regenerate the GraphQL types (never edit them by hand).
3. Add the query in `src/graphql/query/`, the loader and schema in `src/collections/`, the collection in `src/content.config.ts`.

`DATOCMS_API_TOKEN` (read-only) is for the build; `DATOCMS_CMA_TOKEN` (full access) only for the scripts.

## Forms

- `public/api/mail.php` handles both forms and verifies Cloudflare Turnstile. PHP does not run under `astro dev`: test on Aruba or a local PHP server.
- Secrets stay out of git: `.env`, `.env.production`, `public/api/config.php` (each has an example file or entry in `.env.example`).
