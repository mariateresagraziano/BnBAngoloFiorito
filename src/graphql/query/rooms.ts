import { PhotoFragment } from '@graphql/fragment/photo';
import { graphql } from '@graphql/graphql';

export const RoomsPageQuery = graphql(`
  query RoomsPageQuery {
    roomPage {
      intro: _allIntroLocales {
        locale
        value
      }
    }
  }
`);

export const RoomsQuery = graphql(
  `
    query RoomsQuery {
      allRooms {
        name
        description: _allDescriptionLocales {
          locale
          value
        }
        guests: _allGuestsLocales {
          locale
          value
        }
        beds: _allBedsLocales {
          locale
          value
        }
        photos {
          ...PhotoFragment
        }
      }
    }
  `,
  [PhotoFragment],
);
