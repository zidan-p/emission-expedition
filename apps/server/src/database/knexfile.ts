import { AppConfig } from 'app.config';
import {Knex} from 'knex';
import { resolve } from 'path';

console.log("main kenx file")

const config: Knex.Config = {
  client: "pg",
  connection: {
    host: AppConfig.POSTGRES_HOST,
    port: AppConfig.POSTGRES_PORT,
    user: AppConfig.POSTGRES_USER,
    password: AppConfig.POSTGRES_PASSWORD,
    database: AppConfig.POSTGRES_DATABASE,
  },
  migrations: {
    directory: "./migrations",
  },
  // debug: true,
};

export default config;