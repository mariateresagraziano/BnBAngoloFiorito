import { LocalizedTextFragment } from '@graphql/fragment/localizedText';
import { graphql } from '@graphql/graphql';

export const RatePeriodsQuery = graphql(
  `
    query RatePeriodsQuery {
      allRatePeriods(first: 100) {
        id
        position
        period: _allPeriodLocales {
          ...LocalizedTextFragment
        }
        oxfordOne
        oxfordTwo
        africaTwo
        africaThree
      }
    }
  `,
  [LocalizedTextFragment],
);

export const MinimumStaysQuery = graphql(
  `
    query MinimumStaysQuery {
      allMinimumStays(first: 100) {
        id
        position
        period: _allPeriodLocales {
          ...LocalizedTextFragment
        }
        nights
      }
    }
  `,
  [LocalizedTextFragment],
);

export const RatesPageQuery = graphql(
  `
    query RatesPageQuery {
      ratePage {
        updatedOn
        italianBreakfast
        continentalBreakfast
        minimumStayText: _allMinimumStayTextLocales {
          ...LocalizedTextFragment
        }
        taxText: _allTaxTextLocales {
          ...LocalizedTextFragment
        }
        depositText: _allDepositTextLocales {
          ...LocalizedTextFragment
        }
        hoursText: _allHoursTextLocales {
          ...LocalizedTextFragment
        }
        cancellationText: _allCancellationTextLocales {
          ...LocalizedTextFragment
        }
      }
    }
  `,
  [LocalizedTextFragment],
);
