import {Knex} from 'knex';

console.log("kenx migration");

// make migration specific config
const config: Knex.Config = {
  migrations: {
    directory: "./../../src/database/migrations",
    extension: "ts" 
  },
  useNullAsDefault: true
};

export default config;