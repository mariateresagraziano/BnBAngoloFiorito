import { graphql } from '@graphql/graphql';

export const LocalesQuery = graphql(`
  query LocalesQuery {
    _site {
      locales
    }
  }
`);
