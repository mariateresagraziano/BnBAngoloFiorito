import { LocalizedTextFragment } from '@graphql/fragment/localizedText';
import { PhotoFragment } from '@graphql/fragment/photo';
import { graphql } from '@graphql/graphql';

export const AboutQuery = graphql(
  `
    query AboutQuery {
      aboutPage {
        galleryIntro: _allGalleryIntroLocales {
          ...LocalizedTextFragment
        }
        whereText: _allWhereTextLocales {
          ...LocalizedTextFragment
        }
        gardenPhotos {
          ...PhotoFragment
        }
        bnbPhotos {
          ...PhotoFragment
        }
        cityPhotos {
          ...PhotoFragment
        }
        venuePhotos {
          ...PhotoFragment
        }
      }
    }
  `,
  [LocalizedTextFragment, PhotoFragment],
);
