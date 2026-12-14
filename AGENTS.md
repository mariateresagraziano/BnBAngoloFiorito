## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Component structure (atomic design)

Components in `src/components/` follow atomic design. When markup repeats, extract it to the lowest fitting level and reuse it.

- `atoms/` – smallest UI pieces, no dependencies on other components (Button, Logo, NavLink, SectionHeading, AnchorHeading, IconTag, FormField)
- `molecules/` – small groups of atoms (ContactList, SocialLinks, LanguageSwitcher, IconList, MediaBlock, RoomCard, PriceCard, InfoCard, PlaceCard, PhotoGrid, DataTable, PolicyConsent, MapEmbed)
- `organisms/` – page sections (TopBar, Header, MobileNav, Footer, HeroCarousel, ImageSlider, PageTitle, Motto, TileDivider, RoomsSection, RoomDetail, AmenitiesSection, MediaList, PlacesSection, CtaBand, GallerySection, MapSection, ProseSection, ContactForm, ContactCard)
- `templates/` – page layouts (BaseLayout)
- `pages/` – full page compositions taking `lang`; route files in `src/pages/[...lang]/` only render these, once for all languages (`getStaticPaths = langPaths`)

Standalone links (menus, top bar, footer, contacts) use `NavLink` / the `pill-link` utility (soft pill hover, `aria-current` = selected); on green surfaces add `pill-light` to a container. Links inside running text keep daisyUI `link`.

Shared client scripts live in `src/scripts/` (e.g. `lightbox.ts`: PhotoSwipe for any `[data-lightbox]` container); build-time helpers in `src/lib/` (e.g. `toLightboxImages`). Galleries load images with `import.meta.glob` + `imagesByPrefix` (`src/data/images.ts`), so adding a file with the right prefix adds the photo.

UI strings (all microcopy) live in one dictionary per language, `src/i18n/it.ts` (reference keys) and `en.ts`, with `{n}`-style placeholders filled by `t(key, { n })`; structured content (contacts, rooms, amenities, rates…) in `src/data/*.ts` with `Record<Lang, string>` fields; long-form text (terms, privacy) comes from DatoCMS as Structured Text (`legal` collection, ids `<lang>/<slug>`, Italian fallback with a notice), rendered by `LegalPage` with `@datocms/astro` and `AnchorHeading`. What is still in `src/data/` will move to DatoCMS step by step, following the rules below.

Languages are listed once in `src/i18n/config.ts` (also used by `astro.config.mjs`); helpers (`useTranslations`, `localizePath`, `langPaths`) and the menu are in `src/i18n/ui.ts`. To add a language: entry in `config.ts` + a dictionary registered in `ui.ts` + the `Record<Lang, …>` fields still in `src/data/`.

## DatoCMS (integration in progress)

Free plan (300 records, 200 MB of files), one developer plus one non-technical external editor. Rules:

1. Only content the editor will really change goes to DatoCMS: descriptions, opening hours, prices, gallery photos, terms and privacy policy. Microcopy (titles, labels, buttons, messages), contacts and SEO texts stay in the code.
2. The editor menu mirrors the site pages, with Italian labels and a short hint on each field.
3. Every piece of information is written once (e.g. check-in hours); the only exception is the free text of the terms.
4. No technical choices for the editor: icons, slugs, links and layout stay in the code.
5. Italian is required, other languages are optional and fall back to Italian. Do not assume there are only two languages.
6. DatoCMS is read at build time only; missing required content must fail the build.
7. Resize photos to 2400 px on the long side before uploading. Cover images stay in `src/assets` for now.

8. Work on the primary environment only (`main`), no sandbox environments.

Where content lives: collections for what the editor changes, `src/data/` for what only the developer changes, `src/i18n/` for microcopy. Each DatoCMS content is an Astro content collection listed in `src/content.config.ts`:

- `src/graphql/query/*.ts` – one query file per content, typed by `gql.tada`. After changing a model run `npm run dato:schema` to regenerate `schema.graphql` and `graphql-env.d.ts` (never edit them by hand).
- `src/collections/loader.ts` – loaders; missing content throws, never return an empty list silently. Single records (e.g. "Orari") use `singleton` and are read with `getSingleton` (`src/lib/content.ts`).
- `src/collections/schema.ts` – real Zod schemas (no `z.custom`), so invalid data stops the build.
- `src/lib/datocms.ts` – `datoQuery`, the only access to DatoCMS (read-only token).
- `scripts/datocms/` – one-off scripts that create models and first contents (API keys must be singular).

In dev, press `s` + Enter in the terminal (or restart the server) to reload the contents. Import aliases: `@collections`, `@graphql`, `@i18n`, `@lib`.

Tokens go in `.env` (git-ignored): `DATOCMS_API_TOKEN` (read-only, used by the build) and `DATOCMS_CMA_TOKEN` (full access, only for import scripts, never in the build or client code).

## Hosting and forms

The site is a static build deployed via FTP to Aruba (Apache + PHP). Files in `public/` are copied as-is:

- `public/api/mail.php` handles both forms (`type=contatti|prenotazione`), verifies Cloudflare Turnstile server-side, replies JSON `{ ok, code }`; messages are translated client-side in `ContactForm.astro`. Secrets go in `public/api/config.php` (git-ignored, copy from `config.example.php`); the Turnstile site key comes from `PUBLIC_TURNSTILE_SITE_KEY` (`.env`).
- `public/.htaccess` redirects the old `*.php` URLs and serves `404.html`.
- PHP does not run under `astro dev`: test the forms on Aruba (or a local PHP server).

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
