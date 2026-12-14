import { graphql } from '@graphql/graphql';

export const RatePeriodsQuery = graphql(`
  query RatePeriodsQuery {
    allRatePeriods(first: 100) {
      id
      position
      period: _allPeriodLocales {
        locale
        value
      }
      oxfordOne
      oxfordTwo
      africaTwo
      africaThree
    }
  }
`);

export const MinimumStaysQuery = graphql(`
  query MinimumStaysQuery {
    allMinimumStays(first: 100) {
      id
      position
      period: _allPeriodLocales {
        locale
        value
      }
      nights
    }
  }
`);

export const RatesPageQuery = graphql(`
  query RatesPageQuery {
    ratePage {
      updatedOn
      italianBreakfast
      continentalBreakfast
      minimumStayText: _allMinimumStayTextLocales {
        locale
        value
      }
      taxText: _allTaxTextLocales {
        locale
        value
      }
      depositText: _allDepositTextLocales {
        locale
        value
      }
      hoursText: _allHoursTextLocales {
        locale
        value
      }
      cancellationText: _allCancellationTextLocales {
        locale
        value
      }
    }
  }
`);
