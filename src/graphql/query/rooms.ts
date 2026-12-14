import { LocalizedTextFragment } from '@graphql/fragment/localizedText';
import { PhotoFragment } from '@graphql/fragment/photo';
import { graphql } from '@graphql/graphql';

export const RoomsPageQuery = graphql(
  `
    query RoomsPageQuery {
      roomPage {
        intro: _allIntroLocales {
          ...LocalizedTextFragment
        }
      }
    }
  `,
  [LocalizedTextFragment],
);

export const RoomsQuery = graphql(
  `
    query RoomsQuery {
      allRooms {
        name
        description: _allDescriptionLocales {
          ...LocalizedTextFragment
        }
        guests: _allGuestsLocales {
          ...LocalizedTextFragment
        }
        beds: _allBedsLocales {
          ...LocalizedTextFragment
        }
        photos {
          ...PhotoFragment
        }
      }
    }
  `,
  [LocalizedTextFragment, PhotoFragment],
);
