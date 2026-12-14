import { LocalizedTextFragment } from '@graphql/fragment/localizedText';
import { graphql } from '@graphql/graphql';

export const LocationPageQuery = graphql(
  `
    query LocationPageQuery {
      locationPage {
        placeBeaches: _allPlaceBeachesLocales {
          ...LocalizedTextFragment
        }
        placeRestaurants: _allPlaceRestaurantsLocales {
          ...LocalizedTextFragment
        }
        placeCastle: _allPlaceCastleLocales {
          ...LocalizedTextFragment
        }
        placeRome: _allPlaceRomeLocales {
          ...LocalizedTextFragment
        }
        placeThermalBaths: _allPlaceThermalBathsLocales {
          ...LocalizedTextFragment
        }
        placeNecropolis: _allPlaceNecropolisLocales {
          ...LocalizedTextFragment
        }
      }
    }
  `,
  [LocalizedTextFragment],
);
