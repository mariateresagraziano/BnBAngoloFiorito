import { graphql } from '@graphql/graphql';

// `value` arriva null nelle lingue non tradotte: il ripiego sull'italiano lo gestisce la pagina, che mostra un avviso
export const LegalQuery = graphql(`
  query LegalQuery($locale: SiteLocale!) {
    regolamento: houseRule(locale: $locale) {
      title
      body {
        value
      }
    }
    policy: privacyPolicy(locale: $locale) {
      title
      body {
        value
      }
    }
  }
`);
