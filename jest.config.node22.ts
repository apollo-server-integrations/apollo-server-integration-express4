import type { Config } from '@jest/types';
import baseConfig from './jest.config.ts';

// Node.js 22 cannot `require()` ES modules from Jest, so on Node.js 22 the
// `test:node22` script uses this config, which transforms Apollo Server's
// ESM-only packages to CommonJS with Babel instead. Delete it when Node.js 22
// support is dropped: Jest 30.5+ on Node.js 24.9+ needs none of this.
const config: Config.InitialOptions = {
  ...baseConfig,
  transform: {
    ...baseConfig.transform,
    '\\.js$': [
      'babel-jest',
      { presets: [['@babel/preset-env', { targets: { node: 'current' } }]] },
    ],
  },
  transformIgnorePatterns: ['/node_modules/(?!@apollo/server)'],
};

export default config;
