import type { Config } from '@jest/types';

// `@apollo/server` and its test suite are published only as ECMAScript
// modules, so the tests run as ESM too: ts-jest's ESM preset here, and
// `--experimental-vm-modules` in the `test` scripts.
const config: Config.InitialOptions = {
  preset: 'ts-jest/presets/default-esm',
  testEnvironment: 'node',
  roots: ['src'],
  extensionsToTreatAsEsm: ['.ts'],
  transform: {
    '/__tests__/.*.test.ts$': [
      'ts-jest',
      { tsconfig: 'tsconfig.test.json', useESM: true },
    ],
  },
  testRegex: '/__tests__/.*.test.ts$',
  // Jest 30 implements `require(esm)` by evaluating CommonJS modules while
  // the ESM graph is still linking, so `graphql-tag`'s `require('graphql')`
  // sees graphql's ESM entry mid-link and Jest reports a require cycle.
  // Resolving bare `graphql` to its CommonJS build keeps every importer,
  // ESM or CommonJS, on one copy that never re-enters the graph.
  moduleNameMapper: {
    '^graphql$': '<rootDir>/node_modules/graphql/index.js',
  },
  verbose: true,
};

export default config;
