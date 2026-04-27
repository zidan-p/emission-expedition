/** @type {import('jest').Config} */
const config = {
  "preset": 'ts-jest',
  "moduleFileExtensions": [
    "js",
    "json",
    "ts"
  ],
  "rootDir": "src",
  "testRegex": [".*\\.spec\\.ts$",".*\\.test\\.ts$", ".*\\.int-spec\\.ts$"],
  "transform": {
    // "^.+\\.(t|j)s$": "ts-jest",
    "^.+\\.ts$": "ts-jest"
  },
  "collectCoverageFrom": [
    "**/*.(t|j)s"
  ], 
  "coverageDirectory": "../coverage",
  "testEnvironment": "node",
  // "globals": {
  //   'ts-jest': {
  //       useESM: true
  //   }
  // },
  moduleNameMapper: {
    "~/modules/(.*)": "<rootDir>/modules/$1",
    "~/services/(.*)": "<rootDir>/services/$1",
    "~/core/(.*)": "<rootDir>/core/$1",
    "~/infra/(.*)": "<rootDir>/infra/$1",
    "~/shared/(.*)": "<rootDir>/shared/$1",
  },
};

module.exports = config;

process.env = Object.assign(process.env, {
  NODE_ENV: 'local',
});