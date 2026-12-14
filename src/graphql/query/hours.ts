import { graphql } from '@graphql/graphql';

export const HoursQuery = graphql(`
  query HoursQuery {
    openingHour {
      checkInFrom
      checkInTo
      checkOutBy
      breakfastFrom
      breakfastTo
    }
  }
`);
