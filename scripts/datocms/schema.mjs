// Scarica lo schema di DatoCMS in src/graphql/ e rigenera i tipi delle query.
// Da lanciare dopo ogni modifica ai modelli: npm run dato:schema
import { execFileSync } from 'node:child_process';

const run = (...args) => execFileSync('npx', ['gql.tada', ...args], { stdio: 'inherit' });

run(
  'generate-schema',
  'https://graphql.datocms.com/',
  '--header',
  `Authorization: Bearer ${process.env.DATOCMS_API_TOKEN}`,
);
run('generate-output');
