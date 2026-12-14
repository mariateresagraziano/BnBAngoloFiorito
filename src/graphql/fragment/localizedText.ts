import { graphql } from '@graphql/graphql';

/** Testo in tutte le lingue, da usare sui campi `_all…Locales` (schema: localizedText) */
export const LocalizedTextFragment = graphql(`
  fragment LocalizedTextFragment on StringMultiLocaleField @_unmask {
    locale
    value
  }
`);
