import { graphql } from '@graphql/graphql';

// Foto chieste già entro 2400 px: così la build non scarica gli originali, anche se l'editor ne carica di più grandi
const PhotoFragment = graphql(`
  fragment PhotoFragment on FileField @_unmask {
    url(imgixParams: { w: 2400, h: 2400, fit: max, q: 90 })
    width
    height
  }
`);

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
