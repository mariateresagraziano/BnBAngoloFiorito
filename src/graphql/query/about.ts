import { PhotoFragment } from '@graphql/fragment/photo';
import { graphql } from '@graphql/graphql';

export const AboutQuery = graphql(
  `
    query AboutQuery {
      aboutPage {
        galleryIntro: _allGalleryIntroLocales {
          locale
          value
        }
        whereText: _allWhereTextLocales {
          locale
          value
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
  [PhotoFragment],
);
