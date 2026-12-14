// gql.tada: i tipi delle query derivano dallo schema di DatoCMS (file generati con `npm run dato:schema`).
import { initGraphQLTada } from 'gql.tada';
import type { introspection } from './graphql-env';

export const graphql = initGraphQLTada<{
  introspection: introspection;
  scalars: {
    BooleanType: boolean;
    CustomData: Record<string, string>;
    Date: string;
    DateTime: string;
    FloatType: number;
    IntType: number;
    ItemId: string;
    MetaTagAttributes: Record<string, string>;
    UploadId: string;
  };
}>();
