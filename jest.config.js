const viewPackage = require('./packages/view/package.json');

module.exports = {
  verbose: true,
  projects: [
    {
      preset: 'ts-jest/presets/js-with-ts',
      testEnvironment: 'node',
      setupFilesAfterEnv: [
        './jest.config.js',
      ],
      displayName: viewPackage.name,
      testMatch: ['<rootDir>/packages/server/**/?(*.)+(spec|test).[jt]s?(x)'],
    },
  ],
};