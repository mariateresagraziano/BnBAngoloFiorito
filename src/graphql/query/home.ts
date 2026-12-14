import { LocalizedTextFragment } from '@graphql/fragment/localizedText';
import { graphql } from '@graphql/graphql';

export const HomePageQuery = graphql(
  `
    query HomePageQuery {
      homePage {
        slideBnb: _allSlideBnbLocales {
          ...LocalizedTextFragment
        }
        slideRooms: _allSlideRoomsLocales {
          ...LocalizedTextFragment
        }
        slideLocation: _allSlideLocationLocales {
          ...LocalizedTextFragment
        }
        mottoText: _allMottoTextLocales {
          ...LocalizedTextFragment
        }
        amenitiesIntro: _allAmenitiesIntroLocales {
          ...LocalizedTextFragment
        }
      }
    }
  `,
  [LocalizedTextFragment],
);
