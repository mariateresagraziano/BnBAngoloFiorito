import { LocalizedTextFragment } from '@graphql/fragment/localizedText';
import { graphql } from '@graphql/graphql';

export const ServicesPageQuery = graphql(
  `
    query ServicesPageQuery {
      servicePage {
        amenityBreakfast: _allAmenityBreakfastLocales {
          ...LocalizedTextFragment
        }
        amenityParking: _allAmenityParkingLocales {
          ...LocalizedTextFragment
        }
        amenityLuggage: _allAmenityLuggageLocales {
          ...LocalizedTextFragment
        }
        amenityPets: _allAmenityPetsLocales {
          ...LocalizedTextFragment
        }
        amenityShuttle: _allAmenityShuttleLocales {
          ...LocalizedTextFragment
        }
        amenityCleaning: _allAmenityCleaningLocales {
          ...LocalizedTextFragment
        }
        amenityWifi: _allAmenityWifiLocales {
          ...LocalizedTextFragment
        }
        amenityTv: _allAmenityTvLocales {
          ...LocalizedTextFragment
        }
        amenityBathroom: _allAmenityBathroomLocales {
          ...LocalizedTextFragment
        }
        spaceVeranda: _allSpaceVerandaLocales {
          ...LocalizedTextFragment
        }
        spaceParking: _allSpaceParkingLocales {
          ...LocalizedTextFragment
        }
        spaceHospitality: _allSpaceHospitalityLocales {
          ...LocalizedTextFragment
        }
        spaceShuttle: _allSpaceShuttleLocales {
          ...LocalizedTextFragment
        }
        spaceGarden: _allSpaceGardenLocales {
          ...LocalizedTextFragment
        }
      }
    }
  `,
  [LocalizedTextFragment],
);
